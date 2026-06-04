const Booking = require('../models/Booking')
const OTP = require('../models/OTP')
const Event = require('../models/Event')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { sendOTPEmail } = require('../utils/email')

const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString()

exports.sendBookingOTP = async (req, res) => {
  try {
    const otp = generateOTP()
    await OTP.findOneAndDelete({
      email: req.user.email,
      action: 'event_booking',
    })
    await OTP.create({ email: req.user.email, otp, action: 'event_booking' })
    await sendOTPEmail(req.user.email, otp)
    console.log(`Generated booking OTP for ${req.user.email}: ${otp}`)
    res.json({ message: 'OTP sent successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message })
  }
}

exports.bookEvent = async (req, res) => {
  try {
    const { eventId, otp } = req.body
    const otpRecord = await OTP.findOne({
      email: req.user.email,
      otp,
      action: 'event_booking',
    })
    if (!otpRecord) {
      return res.status(400).json({ message: 'Invalid or expired OTP' })
    }
    const event = await Event.findById(eventId)
    if (!event) {
      return res.status(404).json({ message: 'Event not found' })
    }
    if (event.availableSeats <= 0) {
      return res.status(400).json({ message: 'No seats available' })
    }
    const existingBooking = await Booking.findOne({
      userId: req.user._id,
      eventId,
    })
    if (existingBooking) {
      return res
        .status(400)
        .json({ message: 'You have already booked this event' })
    }
    const booking = await Booking.create({
      userId: req.user._id,
      eventId,
      status: 'pending',
      paymentStatus: 'non_paid',
      amount: event.ticketPrice,
    })

    await OTP.deleteOne({ _id: otpRecord._id })
    res.status(201).json({ message: 'Booking request submitted', booking })
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message })
  }
}
