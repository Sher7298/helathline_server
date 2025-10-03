const express = require('express');
const router = express.Router();

const historyRoutes = require('./history');
const wellbeingRoutes = require('./wellbeing');
const conditionRoutes = require('./conditions');
const medicationRoutes = require('./medications');
const symptomRoutes = require('./symptoms');
const lookupRoutes = require('./lookups');

router.use(historyRoutes);
router.use(wellbeingRoutes);
router.use(conditionRoutes);
router.use(medicationRoutes);
router.use(symptomRoutes);
router.use(lookupRoutes);

module.exports = router;