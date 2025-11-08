const Room = require("../models/Room.js");

 const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find();
    // console.log('rooms: ', rooms);
    res.json(rooms);
  } catch (err) {
    console.log('Error occured in getRooms: ', err);
    res.status(400).json({ message: err.message });
  }
};

 const addRoom = async (req, res) => {
  const { name, capacity } = req.body;
  if (!name || !capacity) return res.status(400).json({ message: "Name and capacity are required" });

  try {
    const newRoom = new Room({ name, capacity });
    // console.log('newRoom: ', newRoom);
   const roomCreated = await newRoom.save();
  //  console.log('roomCreated: ', roomCreated);
    res.status(201).json(newRoom);
  } catch (err) {
    console.log('Error occured in addRoom: ', err);
    res.status(400).json({ message: err.message });
  }
};

 const updateRoom = async (req, res) => {
  const { id } = req.params;
  // console.log('id: ', id);
  try {
    const updated = await Room.findByIdAndUpdate(id, req.body, { new: true });
    // console.log('updated: ', updated);
    res.json(updated);
  } catch (err) {
    console.log('Error occured in updateRoom: ', err);
    res.status(400).json({ message: err.message });
  }
};

 const deleteRoom = async (req, res) => {
  const deleteRoomId = req.params.id
  // console.log('deleteRoomId: ', deleteRoomId);
  try {
    await Room.findByIdAndDelete(deleteRoomId);
    res.json({ message: "Room deleted" });
  } catch (err) {
    console.log('Error occured in updateRoom: ', err);
    res.status(400).json({ message: err.message });
  }
};

module.exports={getRooms,addRoom,updateRoom,deleteRoom}
