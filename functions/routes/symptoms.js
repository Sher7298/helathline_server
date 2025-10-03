const express = require('express');
const router = express.Router();

// This data is moved from the Flutter app's SymptomsScreen widget
// and converted to an array of objects for better scalability.
const symptoms = [
    { id: '1', name: 'Abdominal pain' },
    { id: '2', name: 'Chest pain' },
    { id: '3', name: 'Headache' },
    { id: '4', name: 'Back pain' },
    { id: '5', name: 'Joint pain' },
    { id: '6', name: 'Muscle pain' },
    { id: '7', name: 'Breathing difficulties' },
    { id: '8', name: 'Nausea' },
    { id: '9', name: 'Dizziness' },
    { id: '10', name: 'Fatigue' },
    { id: '11', name: 'Fever' },
    { id: '12', name: 'Other' }
];

// GET /symptoms - Returns all common symptoms
router.get('/symptoms', (req, res) => {
  res.json(symptoms);
});

module.exports = router;