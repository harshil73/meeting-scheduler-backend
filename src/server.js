const express = require("express");
const app = express();
const dotenv = require( "dotenv")
const PORT = process.env.PORT || 5000;
const connectDB = require("./config/db.js");
const roomRoutes = require("./routes/roomRoutes.js");
const bookingRoutes = require("./routes/bookingRoutes.js");

dotenv.config();
connectDB();

app.use(express.json());
app.use("/api/rooms", roomRoutes);
app.use("/api/bookings", bookingRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
