const express = require("express");
const router = express.Router();
const fs = require("fs");

// Load model.json
let model;
try {
  const data = fs.readFileSync("model.json"); // make sure model.json is in backend root
  model = JSON.parse(data);
} catch (err) {
  console.error("Error loading model.json:", err);
}

// POST /api/predict
router.post("/", (req, res) => {
  try {
    const { quiz_marks, attendance, study_hours } = req.body;

    if (
      quiz_marks === undefined ||
      attendance === undefined ||
      study_hours === undefined
    ) {
      return res.status(400).json({ error: "Missing input values" });
    }

    // Scale inputs using scaler mean and scale
    const x = [quiz_marks, attendance, study_hours].map(
      (val, idx) => (val - model.scaler_mean[idx]) / model.scaler_scale[idx]
    );

    // Logistic regression prediction
    const z =
      x.reduce((sum, val, idx) => sum + val * model.coefficients[idx], 0) +
      model.intercept;
    const prob = 1 / (1 + Math.exp(-z));
    const predicted = prob >= 0.5 ? 1 : 0;

    res.json({ predicted, probability: prob.toFixed(2) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
