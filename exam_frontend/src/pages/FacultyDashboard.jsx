import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./FacultyDashboard.css";

const FacultyDashboard = () => {
  const navigate = useNavigate();
  const [tests, setTests] = useState([]);

 
  const [showUploadModal, setShowUploadModal] = useState(false);


  const [existingTestId, setExistingTestId] = useState(null);
  const [existingFile, setExistingFile] = useState(null);

  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newFile, setNewFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const facultyName = localStorage.getItem("facultyName") || "Faculty";
  const facultyId = localStorage.getItem("facultyId");

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isFacultyLoggedIn");
    if (!isLoggedIn) {
      navigate("/faculty-login", { replace: true });
    } else if (facultyId) {
      fetchTests(facultyId);
    }
  }, [navigate, facultyId]);

  const fetchTests = async (facultyId) => {
    try {
      const res = await axios.get(
        `http://127.0.0.1:8000/api/tests/?faculty=${facultyId}`
      );
      setTests(res.data);
    } catch (err) {
      console.error("Error fetching tests:", err);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/faculty-login", { replace: true });
  };
  const uploadToExistingTest = async () => {
    if (!existingTestId || !existingFile) {
      setMessage("Please select a test and file!");
      return;
    }

    let formData = new FormData();
    formData.append("file", existingFile);
    formData.append("test_id", existingTestId);

    try {
      setLoading(true);
      setMessage("");

      await axios.post("http://127.0.0.1:8000/api/upload-mcq/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage("Questions added to existing test successfully!");
      setExistingFile(null);
      setExistingTestId(null);
      fetchTests(facultyId);
    } catch (err) {
      console.error(err);
      setMessage("Error uploading file to existing test.");
    } finally {
      setLoading(false);
    }
  };
  const uploadNewTest = async () => {
    if (!newTitle || !newFile) {
      setMessage("Please enter title and upload a file!");
      return;
    }

    let formData = new FormData();
    formData.append("file", newFile);
    formData.append("title", newTitle);
    formData.append("description", newDesc);
    formData.append("faculty_id", facultyId);

    try {
      setLoading(true);
      setMessage("");

      await axios.post(
        "http://127.0.0.1:8000/api/upload-mcq-create-test/",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      setMessage("New test created and questions added successfully!");

      setNewTitle("");
      setNewDesc("");
      setNewFile(null);

      fetchTests(facultyId);
    } catch (err) {
      console.error(err);
      setMessage("Error creating new test with uploaded MCQs.");
    } finally {
      setLoading(false);
    }
  };

  return (

    <div >
    <div className="header-cont">
    <div className="header">Faculty Dashboard</div> 
    <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </div>
    <div className="border-h"></div>
    <div className="faculty-N">
      <h2>Welcome,Faculty</h2>
      <p>Here you can manage tests and upload MCQs.</p>
      </div>
      <div className="border-F"></div>
      <div>
        <div className="main-block">
        <div className="all-buttons">
       <div className="dashboard-buttons">
        <button onClick={() => navigate("/add-exam")}>Add Exam</button>
        <button onClick={() => setShowUploadModal(true)}>
          Upload MCQ File
        </button>
        <button onClick={() => alert("View Results Coming Soon!")}>
          View Results
        </button>
      </div>
      </div>
       <div className="my-test">
      <h2>My Created Tests</h2>

      {tests.length > 0 ? (
        <ul>
          {tests.map((test) => (
            <li key={test.id}>
              <strong>{test.title}</strong>
              {test.description && <p>{test.description}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <p>No tests created yet.</p>
        
      )} </div></div>
      {showUploadModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2>Upload MCQ File</h2>
            <div className="create-test">
            <h3>➤ Create New Test</h3>
            <input
              type="text"
              placeholder="Test Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <input
              type="text"
              placeholder="Description (optional)"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
            />
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setNewFile(e.target.files[0])}
            />
            <button onClick={uploadNewTest}>
              Create New Test + Upload
            </button>
            <div className="space-cont"></div>
            </div>
             <div className="upload-test"> 
            <h3>➤ Upload to Existing Test</h3>
            <select 
              value={existingTestId || ""}
              onChange={(e) => setExistingTestId(e.target.value)}
            >
              <option value="">Select Test</option>
              {tests.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>

            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => setExistingFile(e.target.files[0])}
            />

            <button onClick={uploadToExistingTest}>
              Upload to Existing Test
            </button>

            {loading && <p>Uploading... Please wait.</p>}
            {message && <p className="message">{message}</p>}

            <button
              className="close-btn"
              onClick={() => {
                setShowUploadModal(false);
                setMessage("");
              }}
            >
              Close
            </button>
          </div>
        </div>
        </div>
        
      )}

      
    </div>
    </div>
  );
};

export default FacultyDashboard;
