const express = require('express');
const router = express.Router();

// This data is moved from the Flutter app's MedicationScreen widget
// and converted to an array of objects for better scalability.
const commonMedications = [
    { id: '1', name: 'Paracetamol' },
    { id: '2', name: 'Ibuprofen' },
    { id: '3', name: 'Amoxicillin' },
    { id: '4', name: 'Omeprazole' },
    { id: '5', name: 'Metformin' },
    { id: '6', name: 'Atorvastatin' },
    { id: '7', name: 'Aspirin' },
    { id: '8', name: 'Warfarin' },
    { id: '9', name: 'Levothyroxine' },
    { id: '10', name: 'Amlodipine' },
    { id: '11', name: 'Losartan' },
    { id: '12', name: 'Simvastatin' }
];

// GET /medications - Returns all common medications
router.get('/medications', (req, res) => {
  res.json(commonMedications);
});

module.exports = router;