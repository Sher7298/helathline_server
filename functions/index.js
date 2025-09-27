// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Import routes
const apiRoutes = require('./routes');

// Middleware to parse JSON bodies
app.use(express.json());

// Use the API routes
app.use(process.env.API_PREFIX || '/api', apiRoutes);

// A simple root route
app.get('/', (req, res) => {
  res.send('Welcome to the Healthline Server!');
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});