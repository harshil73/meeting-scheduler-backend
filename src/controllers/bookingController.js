const Booking = require("../models/Booking.js");
const { isWithinBusinessHours, isValidDuration } = require("../utils/valiadtion.js");
const moment = require ("moment");

const createBooking = async (req, res) => {
  const { room, date, startTime, endTime, title, description } = req.body;
  // console.log('room, date, startTime, endTime, title, description: ', room, date, startTime, endTime, title, description);

  if (!room || !date || !startTime || !endTime)
    return res.status(400).json({ message: "Missing required fields" });

  if (moment(startTime, "HH:mm").isSameOrAfter(moment(endTime, "HH:mm")))
    return res.status(400).json({ message: "Start time must be before end time" });

  if (!isWithinBusinessHours(startTime, endTime))
    return res.status(400).json({ message: "Booking must be within business hours" });

  if (!isValidDuration(startTime, endTime))
    return res.status(400).json({ message: "Duration must be between 30 min to 4 hours" });

  const conflict = await Booking.findOne({
    room,
    date,
    $or: [
      { startTime: { $lt: endTime }, endTime: { $gt: startTime } } 
    ],
  });
  
  // console.log('conflict: ', conflict);
  if (conflict)
    return res.status(400).json({ message: "Conflict: Room already booked for this time" });

  const booking = new Booking({ room, date, startTime, endTime, title, description });
 const bookingSaved = await booking.save();
//  console.log('bookingSaved: ', bookingSaved);
  res.status(201).json(booking);
};

const getBookingsByRoom = async (req, res) => {
  const { roomId } = req.params;
  // console.log('roomId: ', roomId);
  try {
  const bookings = await Booking.find({ room: roomId }).sort({ date: 1, startTime: 1 });
  res.json(bookings);
  } catch (err) {
    console.log('Error occured in getBookingsByRoom: ', err);
    res.status(400).json({ message: err.message });
  }
};

const getBookingsByDate = async (req, res) => {
  // console.log('helllooooo');
  const { date } = req.params;
  // console.log('date: ', date);
  try {
  const bookings = await Booking.find({ date }).populate("room");
  res.json(bookings);
  } catch (err) {
    console.log('Error occured in getBookingsByDate: ', err);
    res.status(400).json({ message: err.message });
  }
};

const updateBooking = async (req, res) => {
  const { id } = req.params;
  // console.log('id: ', id);
  try {
  const updated = await Booking.findByIdAndUpdate(id, req.body, { new: true });
  // console.log('updated: ', updated);
  res.json(updated);
  } catch (error) {
    console.log('Error occured in updateBooking: ', err);
    res.status(400).json({ message: err.message });
  }
};

const deleteBooking = async (req, res) => {
  const deleteBookingId = req.params.id
  // console.log('deleteBookingId: ', deleteBookingId);
  try {
  const bookingDeleted = await Booking.findByIdAndDelete(deleteBookingId);
  // console.log('bookingDeleted: ', bookingDeleted);
  res.json({ message: "Booking deleted" });  
  } catch (error) {
    console.log('Error occured in updateBooking: ', err);
    res.status(400).json({ message: err.message });
  }
};

module.exports = {createBooking,getBookingsByDate,getBookingsByRoom,updateBooking,deleteBooking}
