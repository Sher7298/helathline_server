const express = require('express');
const router = express.Router();

// This data is moved from the Flutter app's HistoryProvider
const historyItems = [
  {
    id: 1,
    type: "Health Advice",
    title: "Back Pain Consultation",
    date: "2024-12-08",
    time: "14:30",
    status: "completed",
    doctor: "Dr. Sarah Johnson",
    notes: "Recommended physiotherapy and pain management exercises",
  },
  {
    id: 2,
    type: "Medication Help",
    title: "Ibuprofen Side Effects",
    date: "2024-12-05",
    time: "09:15",
    status: "completed",
    doctor: "Pharmacist Mike Chen",
    notes: "Discussed dosage and potential stomach irritation",
  },
  {
    id: 3,
    type: "Symptom Assessment",
    title: "Headache Assessment",
    date: "2024-12-03",
    time: "16:45",
    status: "pending",
    doctor: "Dr. Emily Roberts",
    notes: "Waiting for follow-up appointment",
  },
  {
    id: 4,
    type: "Video Consultation",
    title: "General Check-up",
    date: "2024-11-28",
    time: "11:00",
    status: "completed",
    doctor: "Dr. James Wilson",
    notes: "Annual health review - all results normal",
  },
];

// GET /history - Returns all history items
router.get('/history', (req, res) => {
  res.json(historyItems);
});

module.exports = router;