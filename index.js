// index.js
require('dotenv').config();
const express = require('express');
const connectDB = require('./server/config/db.js');
const userRoutes = require('./server/routes/userRoutes.js');

const app = express();
const port = 5000 || process.env.PORT;

try {
  connectDB();
} catch (error) {
  console.error('Database connection error:', error);
}

app.use(express.json());
app.use('/api/users', userRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});