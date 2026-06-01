const User = require('../models/User')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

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
    const user = new User({ name, email, password: hashedPassword })
    await user.save()

    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    console.log(`Generated OTP for ${email}: ${otp}`)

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

    res.status(200).json({ message: 'User logged in successfully' })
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
