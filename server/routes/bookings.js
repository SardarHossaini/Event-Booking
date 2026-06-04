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
  confirmPayment,
} = require('../controllers/bookingController')

router.post('/', protect, bookEvent)
router.post('/send-otp', protect, sendBookingOTP)
router.get('/', protect, getAllBookings)
router.get('/my', protect, getUserBookings)
router.put('/:id', protect, updateBookingStatus)
router.put('/:id/confirm', protect, admin, confirmPayment)
router.delete('/:id', protect, cancelBooking)

module.exports = router
