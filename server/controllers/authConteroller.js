const User = require('../models/User')

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body

    // Check if user already exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' })
    }

    // Create new user
    const user = new User({ name, email, password })
    await user.save()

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

    // Check if password is correct
    const isMatch = await user.comparePassword(password)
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
