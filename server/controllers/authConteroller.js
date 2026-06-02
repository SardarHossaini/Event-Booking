const User = require('../models/User')
const OTP = require('../models/OTP')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { sendOTPEmail } = require('../utils/email')

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body

    // Check if user already exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' })
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    // Create new user
    const user = new User.create({
      name,
      email,
      password: hashedPassword,
      role: 'user',
      isVerified: false,
    })
    await user.save()

    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    console.log(`Generated OTP for ${email}: ${otp}`)
    await OTP.create({ email, otp, action: 'account_verification' })
    // await sendOTPEmail(email, otp, 'account_verification')

    res.status(201).json({ message: 'User registered successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Error registering user' })
  }
}

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body

    // Find user by email
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' })
    }

    // check the hashed password
    const hashedPassword = user.password

    // Check if password is correct
    const isMatch = await bcrypt.compare(password, hashedPassword)
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' })
    }

    if (!user.isVerified && user.role === 'user') {
      const otp = Math.floor(100000 + Math.random() * 900000).toString()
      await OTP.deleteMany({ email, action: 'account_verification' }) // Remove any existing OTPs for this email
      await OTP.create({ email, otp, action: 'account_verification' })
      // await sendOTPEmail(email, otp, 'account_verification')
      return res
        .status(400)
        .json({ message: 'Account not verified. OTP sent to email.' })
    }
    res.status(200).json({ message: 'User logged in successfully', _id:user.id, name:user.name, email:user.email, role:user.role, token: generateToken(user._id, user.role) })
  } catch (error) {
    res.status(500).json({ message: 'Error logging in user' })
  }
}

const verifyOTP = async (req, res) => {
  // Placeholder for OTP verification logic
  res.status(200).json({ message: 'OTP verified successfully' })
}

module.exports = {
  registerUser,
  loginUser,
  verifyOTP,
}
