const Event = require('../models/Event')

exports.getAllEvents = async (req, res) => {
  try {
    const filters = {}
    if (req.query.category) {
      filters.category = req.query.category
    }
    if (req.query.ticketPrice) {
      filters.ticketPrice = { $lte: req.query.ticketPrice }
    }

    const events = await Event.find()
    res.status(200).json(events)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
    if (!event) {
      return res.status(404).json({ message: 'Event not found' })
    }
    res.status(200).json(event)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      date,
      location,
      category,
      totalSeats,
      ticketPrice,
      imageUrl,
    } = req.body
    const event = await Event.create({
      title,
      description,
      date,
      location,
      category,
      totalSeats,
      ticketPrice,
      imageUrl,
    })
    res.status(201).json(event)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.updateEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      date,
      location,
      category,
      totalSeats,
      ticketPrice,
      imageUrl,
    } = req.body
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      {
        title,
        description,
        date,
        location,
        category,
        totalSeats,
        ticketPrice,
        imageUrl,
      },
      { new: true }
    )
    if (!event) {
      res.status(404).json({ error: 'Event not found' })
    }
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id)
    if (!event) {
      res.status(404).json({ error: 'Event not found' })
    }
    res.status(200).json({ message: 'Event deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
