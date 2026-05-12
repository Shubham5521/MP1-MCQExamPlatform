import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Exam.css";

const ExamPage = () => {
  const { testId } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  const studentId = localStorage.getItem("student_id"); // ⬅️ Student ID from login

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/questions/test/${testId}/`)
      .then((res) => {
        setQuestions(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [testId]);

  // ⭐ Save individual answer to backend
  const handleOptionChange = async (questionId, optionIndex) => {
    setAnswers({ ...answers, [questionId]: optionIndex });

    try {
      await axios.post("http://127.0.0.1:8000/save-answer/", {
        student_id: studentId,
        test_id: testId,
        question_id: questionId,
        selected_option: optionIndex,
        time_taken: 5, // you can update actual timer logic later
      });
    } catch (error) {
      console.error("Error saving answer:", error);
    }
  };

  // ⭐ Submit test → calculate result → save in backend → redirect to result page
  const handleSubmit = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/submit-test/", {
        student_id: studentId,
        test_id: testId,
      });

      // result returned from backend
      const resultData = res.data.result;

      navigate("/result", {
        state: resultData,
      });
    } catch (error) {
      console.error("Error submitting test:", error);
    }
  };

  if (loading) {
    return <p>Loading questions...</p>;
  }

  return (
    <div style={{ backgroundColor: "#e7f6ff" }}>
      <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
        <h2
          style={{
            textAlign: "center",
            marginBottom: "12px",
            color: "#333",
          }}
        >
          Test ID: {testId}
        </h2>

        {questions.length === 0 ? (
          <p>No questions found!</p>
        ) : (
          <>
            {questions.map((q, i) => (
              <div
                className="question-block"
                key={q.id}
                style={{
                  border: "none",
                  padding: "15px",
                  marginBottom: "15px",
                  borderRadius: "8px",
                  backgroundColor: "#f9f9f9",
                }}
              >
                <p
                  style={{
                    fontWeight: "bold",
                    marginBottom: "10px",
                  }}
                >
                  Q{i + 1}: {q.text}
                </p>

                {[q.option1, q.option2, q.option3, q.option4].map(
                  (option, index) => (
                    <label
                      key={index}
                      style={{
                        display: "block",
                        marginLeft: "15px",
                        marginBottom: "8px",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="radio"
                        name={`q${q.id}`}
                        value={index + 1}
                        checked={answers[q.id] === index + 1}
                        onChange={() =>
                          handleOptionChange(q.id, index + 1)
                        }
                        style={{ marginRight: "8px" }}
                      />
                      {option}
                    </label>
                  )
                )}
              </div>
            ))}

            <div style={{ textAlign: "center" }}>
              <button
                onClick={handleSubmit}
                style={{
                  padding: "10px 25px",
                  height: "50px",
                  backgroundColor: "#2e78dd",
                  color: "white",
                  cursor: "pointer",
                  fontWeight: "bold",
                  border: "none",
                  borderRadius: "5px",
                  fontSize: "18px",
                }}
              >
                Submit Test
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ExamPage;
