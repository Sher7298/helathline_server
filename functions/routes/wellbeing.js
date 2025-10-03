const express = require('express');
const router = express.Router();

// This data is moved from the Flutter app's WellbeingForYouSection widget.
// Note: Colors and Icons are stored as strings to be parsed by the client.
const wellbeingCards = [
  {
    title: "Mindful Wellbeing",
    description: "Your mental health is just as important as your physical health. Important as your physical health.",
    icon: "favorite_border",
    bgColor: "#FCE4EC",
    iconColor: "#D81B60",
  },
  {
    title: "Nutrition & Diet",
    description: "Fuel your body with the right foods. Focus on a balanced diet with plenty of fruits and vegetables.",
    icon: "restaurant_menu",
    bgColor: "#E8F5E9",
    iconColor: "#2E7D32",
  },
];

// GET /wellbeing - Returns all wellbeing cards
router.get('/wellbeing', (req, res) => {
  res.json(wellbeingCards);
});

module.exports = router;