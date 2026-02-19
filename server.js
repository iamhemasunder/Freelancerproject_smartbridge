const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// Stability logic for DB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("🚀 Database Connected Successfully");
  } catch (err) {
    console.error("❌ DB Error, Retrying...");
    setTimeout(connectDB, 5000);
  }
};
connectDB();

app.use('/api/auth', require('./routes/auth'));
app.use('/api/projects', require('./routes/projects'));

app.listen(5000, () => console.log("Server running on port 5000"));