// ml.js
const fs = require("fs");
const path = require("path");

const modelPath = path.join(__dirname, "model.json");
if (!fs.existsSync(modelPath)) {
  throw new Error("❌ model.json not found. Please copy it from your Python project.");
}
const model = JSON.parse(fs.readFileSync(modelPath, "utf8"));

function sigmoid(z) {
  return 1 / (1 + Math.exp(-z));
}

function predict(inputObj) {
  const order = model.feature_order;
  const x = order.map((k) => parseFloat(inputObj[k] || 0));

  const mean = model.scaler_mean;
  const scale = model.scaler_scale;
  const x_scaled = x.map((val, i) => (val - mean[i]) / (scale[i] || 1));

  const coef = model.coefficients;
  let z = model.intercept;
  for (let i = 0; i < coef.length; i++) z += coef[i] * x_scaled[i];

  const prob = sigmoid(z);
  const predicted = prob >= 0.5 ? 1 : 0;
  return { probability: prob, predicted };
}

module.exports = { predict };
