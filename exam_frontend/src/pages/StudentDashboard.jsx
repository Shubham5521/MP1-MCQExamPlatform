import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./StudentDashboard.css"
import userIcon from "../Images/userIcon.svg"

const StudentDashboard = () => {
  const [tests, setTests] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isStudentLoggedIn");
    if (!isLoggedIn) {
      navigate("/student-login");
      return;
    }

    axios
      .get("http://127.0.0.1:8000/api/available-tests/", { withCredentials: true,})
      .then((res) => setTests(res.data))
      .catch((err) => console.error(err));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isStudentLoggedIn");
    navigate("/student-login");
  };

  return (
    <div className="main-container">
      <div className="header-user">
      <div className="welcome-user">Welcome,User</div>
      <div className="user-box">
        <img className="user-Icon" src={userIcon}  />
      <button className="LogOut" onClick={handleLogout} >
          Logout
        </button>
        </div>
        </div>
        <div style={{backgroundColor :"gray", height:"1px" , marginTop:"14px" ,marginBottom: "60px"}}></div>
      <div>
      <div className="main-content">
        <h2>Available Tests</h2>
      </div>
      <div className="space-Ava" ></div>

      {tests.length === 0 ? (
        <p>No test available</p>
      ) : (
        tests.map((test) => (
          <div  className="main-box" key={test.id}  style={{ border: "none", margin: "20px", padding: "10px", borderRadius: "8px" ,height:"70px" }}>
            <div className="test-desc"> 
            <h3>{test.title}</h3>
            <p>{test.description}</p>
            </div>
            <div className="sub-button">
            <Link to={`/test/${test.id}`}>
              <button>Start Test</button>
            </Link>
            </div>
          </div>
        ))
      )}
      <div></div>
    </div>
    </div>
  );
};

export default StudentDashboard;
