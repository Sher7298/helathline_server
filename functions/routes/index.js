const express = require('express');
const router = express.Router();

// Import controller
const healthController = require('../controller/healthController');

// Define a GET route for health check
router.get('/health', healthController.checkHealth);

module.exports = router;