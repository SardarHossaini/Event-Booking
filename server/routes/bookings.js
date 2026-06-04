const express = require('express')
const router = express.Router()
const { protect, admin } = require('../middleware/auth')

const {
  bookEvent,
  getAllBookings,
  getUserBookings,
  updateBookingStatus,
  cancelBooking,
  sendBookingOTP,
  confirmBooking,
} = require('../controllers/bookingController')

router.post('/', protect, bookEvent)
router.post('/send-otp', protect, sendBookingOTP)
router.get('/my', protect, getUserBookings)
router.put('/:id/confirm', protect, admin, confirmBooking)
router.delete('/:id', protect, cancelBooking)

module.exports = router
