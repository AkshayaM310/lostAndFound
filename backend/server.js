const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

/* -------------------- MIDDLEWARE -------------------- */
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

/* -------------------- MONGODB ATLAS CONNECTION -------------------- */
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 10000, // waits 10s before failing
  })
  .then(() => {
    console.log('✅ MongoDB Atlas Connected Successfully');
  })
  .catch((error) => {
    console.error('❌ MongoDB Atlas Connection Failed');
    console.error(error.message);
    process.exit(1); // stop server if DB fails
  });

/* -------------------- ROUTES -------------------- */
app.use('/api/items', require('./routes/items'));

/* -------------------- SERVER START -------------------- */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
