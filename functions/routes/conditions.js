const express = require('express');
const router = express.Router();

// This data is moved from the Flutter app's HealthScreen widget
// and converted to an array of objects.
const commonConditions = [
    { id: '1', name: 'Arthritis' },
    { id: '2', name: 'Back Pain' },
    { id: '3', name: 'Headache' },
    { id: '4', name: 'Chest Pain' },
    { id: '5', name: 'Stomach Pain' },
    { id: '6', name: 'Fever' },
    { id: '7', name: 'Cough' },
    { id: '8', name: 'Fatigue' },
    { id: '9', name: 'Diabetes' },
    { id: '10', name: 'High Blood Pressure' },
    { id: '11', name: 'Asthma' },
    { id: '12', name: 'Depression' },
    { id: '13', name: 'Anxiety' }
];

// GET /conditions - Returns all common conditions
router.get('/conditions', (req, res) => {
  res.json(commonConditions);
});

module.exports = router;