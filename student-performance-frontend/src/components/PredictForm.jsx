// src/components/PredictForm.jsx
import React, { useState } from "react";

export default function PredictForm() {
  const [quiz_marks, setQuizMarks] = useState("");
  const [attendance, setAttendance] = useState("");
  const [study_hours, setStudyHours] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("http://localhost:5000/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quiz_marks: Number(quiz_marks),
          attendance: Number(attendance),
          study_hours: Number(study_hours),
        }),
      });

      if (!res.ok) throw new Error("Server returned an error");

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error("Fetch error:", err);
      setResult({ error: "Server connection error!" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2>🎓 Student Performance Prediction</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <label>Quiz Marks (0-100)</label>
          <input
            type="number"
            value={quiz_marks}
            onChange={(e) => setQuizMarks(e.target.value)}
            required
          />

          <label>Attendance (%)</label>
          <input
            type="number"
            value={attendance}
            onChange={(e) => setAttendance(e.target.value)}
            required
          />

          <label>Study Hours (per day)</label>
          <input
            type="number"
            value={study_hours}
            onChange={(e) => setStudyHours(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Predicting..." : "Predict"}
          </button>
        </form>

        {result && (
          <div style={styles.result}>
            {result.error ? (
              <p style={{ color: "red" }}>{result.error}</p>
            ) : (
              <>
                <h3>Result:</h3>
                <p>
                  <strong>Prediction:</strong>{" "}
                  {result.predicted === 1 ? "✅ Pass" : "❌ Fail"}
                </p>
                <p>
                  <strong>Probability:</strong>{" "}
                  {(result.probability * 100).toFixed(2)}%
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// CSS-in-JS styles
const styles = {
  page: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center", // center horizontally
    alignItems: "center",     // center vertically
    backgroundColor: "#e0e0e0",
    fontFamily: "Arial, sans-serif",
  },
  container: {
    maxWidth: "400px",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
    textAlign: "center",
    backgroundColor: "#fff",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "10px",
  },
  result: {
    marginTop: "20px",
    backgroundColor: "#f9f9f9",
    padding: "10px",
    borderRadius: "8px",
  },
};
