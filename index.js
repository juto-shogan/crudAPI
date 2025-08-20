require('dotenv').config();
const express = require('express');
const connectDB = require('./server/config/db.js');

const app = express();
const port = 5000 || process.env.PORT;

try {
  connectDB();
} catch (error) {
  console.error('Database connection error:', error);
}

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
