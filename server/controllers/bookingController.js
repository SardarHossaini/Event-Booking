const Booking = require("../models/Booking");
const OTP = require("../models/OTP");
const Event = require("../models/Event");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { sendOTPEmail } = require("../utils/email");

const generateOTP = () =>
  Math.floor(100000 + Math.random() * 900000).toString();

exports.sendBookingOTP = async (req, res) => {
  try {
    const otp = generateOTP();
    await OTP.findOneAndDelete({
      email: req.user.email,
      action: "event_booking",
    });
    await OTP.create({ email: req.user.email, otp, action: "event_booking" });
    await sendOTPEmail(req.user.email, otp);
    console.log(`Generated booking OTP for ${req.user.email}: ${otp}`);
    res.json({ message: "OTP sent successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

exports.bookEvent = async (req, res) => {
  try {
    const { eventId, otp } = req.body;
    const otpRecord = await OTP.findOne({
      email: req.user.email,
      otp,
      action: "event_booking",
    });
    if (!otpRecord) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    if (event.availableSeats <= 0) {
      return res.status(400).json({ message: "No seats available" });
    }
    const existingBooking = await Booking.findOne({
      userId: req.user._id,
      eventId,
    });
    if (existingBooking) {
      return res
        .status(400)
        .json({ message: "You have already booked this event" });
    }
    const booking = await Booking.create({
      userId: req.user._id,
      eventId,
      status: "pending",
      paymentStatus: "not_paid",
      amount: event.ticketPrice,
    });

    await OTP.deleteOne({ _id: otpRecord._id });
    res.status(201).json({ message: "Booking request submitted", booking });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

exports.confirmBooking = async (req, res) => {
  try {
    const paymentResult = req.body.paymentStatus;
    if (!["paid", "failed"].includes(paymentResult)) {
      return res.status(400).json({ message: "Invalid payment status" });
    }
    const booking = await Booking.findById(req.params.id).populate("eventId");
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    if (booking.status !== "pending") {
      return res.status(400).json({ message: "Booking cannot be confirmed" });
    }
    const event = await Event.findById(booking.eventId);
    if (event.totalSeats <= 0) {
      return res.status(400).json({ message: "No seats available" });
    }
    booking.status = "confirmed";
    booking.paymentStatus = "paid";
    await booking.save();
    event.availableSeats -= 1;
    await event.save();
    await sendBookingEmail(req.user.email, event.title, booking._id);
    res.json({ message: "Booking confirmed", booking });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

exports.getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user._id }).populate(
      "eventId",
    );
    res.json({ bookings });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    if (booking.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }
    booking.status = "cancelled";
    await booking.save();

    if (booking.status === "confirmed") {
      const event = await Event.findById(booking.eventId);
      event.availableSeats += 1;
      await event.save();
    }
    await booking.remove();
    res.json({ message: "Booking cancelled" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
