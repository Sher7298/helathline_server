const express = require('express');
const router = express.Router();

// Data moved from the Flutter app's PersonalDetailsScreen

const genders = [
    { id: '1', name: 'Male' },
    { id: '2', name: 'Female' },
    { id: '3', name: 'Other' }
];

const ethnicities = [
    { id: '1', name: 'Asian' },
    { id: '2', name: 'European' },
    { id: '3', name: 'Māori' },
    { id: '4', name: 'Pasifika' },
    { id: '5', name: 'Other' }
];

const relationships = [
    { id: '1', name: 'Parent' },
    { id: '2', name: 'Sibling' },
    { id: '3', name: 'Friend' },
    { id: '4', name: 'Spouse' },
    { id: '5', name: 'Other' }
];

// --- API Endpoints ---

router.get('/genders', (req, res) => res.json(genders));

router.get('/ethnicities', (req, res) => res.json(ethnicities));

router.get('/relationships', (req, res) => res.json(relationships));

module.exports = router;