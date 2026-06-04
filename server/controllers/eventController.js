

const getAllEvents = async (req, res) => {
  try {
    const filters={}
    if(req.query.category){
      filters.category=req.query.category
    }
    if(req.query.ticketPrice){
      filters.ticketPrice={$lte:req.query.ticketPrice}
    }  

    const events = await Event.find()
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}