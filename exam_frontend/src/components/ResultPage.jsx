import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Received from ExamPage navigation
  const result = location.state;

  if (!result) {
    return <h2>No result data. Please attempt a test first.</h2>;
  }

  const {
    total_questions,
    correct_answers,
    wrong_answers,
    skipped_questions,
    score,
    percentage,
    test_id,
  } = result;

  // 📌 Pie Chart Data
  const pieData = {
    labels: ["Correct", "Wrong", "Skipped"],
    datasets: [
      {
        data: [correct_answers, wrong_answers, skipped_questions],
        backgroundColor: ["#4CAF50", "#F44336", "#FFCE56"],
      },
    ],
  };

  // 📌 Bar Chart Data
  const barData = {
    labels: ["Score"],
    datasets: [
      {
        label: "Marks Obtained",
        data: [score],
        backgroundColor: "#4287f5",
      },
      {
        label: "Total Marks",
        data: [total_questions],
        backgroundColor: "#90caf9",
      },
    ],
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2 style={{ textAlign: "center", color: "#333" }}>
        Test Result (Test ID: {test_id})
      </h2>

      {/* Summary Cards */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          marginTop: "20px",
          flexWrap: "wrap",
        }}
      >
        <div className="card">
          <h3>Total Questions</h3>
          <p>{total_questions}</p>
        </div>

        <div className="card">
          <h3>Correct</h3>
          <p>{correct_answers}</p>
        </div>

        <div className="card">
          <h3>Wrong</h3>
          <p>{wrong_answers}</p>
        </div>

        <div className="card">
          <h3>Skipped</h3>
          <p>{skipped_questions}</p>
        </div>

        <div className="card">
          <h3>Percentage</h3>
          <p>{percentage}%</p>
        </div>
      </div>

      {/* Pie Chart */}
      <div style={{ width: "350px", margin: "40px auto" }}>
        <h3 style={{ textAlign: "center" }}>Answer Distribution</h3>
        <Pie data={pieData} />
      </div>

      {/* Bar Chart */}
      <div style={{ width: "500px", margin: "40px auto" }}>
        <h3 style={{ textAlign: "center" }}>Score Comparison</h3>
        <Bar data={barData} />
      </div>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "10px 20px",
            backgroundColor: "#2e78dd",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "18px",
          }}
        >
          Back to Home
        </button>
      </div>

      {/* Simple CSS */}
      <style>{`
        .card {
          width: 180px;
          background: #f5faff;
          padding: 15px;
          margin: 10px;
          text-align: center;
          border-radius: 10px;
          box-shadow: 0px 3px 10px rgba(0,0,0,0.1);
        }
        .card h3 {
          margin-bottom: 5px;
        }
        .card p {
          font-size: 20px;
          font-weight: bold;
        }
      `}</style>
    </div>
  );
};

export default ResultPage;
