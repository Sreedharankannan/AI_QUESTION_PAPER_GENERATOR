import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Dashboard.css";

function Dashboard() {
    const [file, setFile] = useState(null);
    const [modelFile, setModelFile] = useState(null);
    const [showProfile, setShowProfile] = useState(false);
    const [uploadSuccess, setUploadSuccess] = useState(false);
    const [extractedContent, setExtractedContent] = useState("");  // NEW
    const navigate = useNavigate();

    const handleFileChange = (event) => {
        setFile(event.target.files[0]);
    };

    const handleModelFileChange = (event) => {
        setModelFile(event.target.files[0]);
    };

    const handleUpload = async () => {
        if (!file) {
            alert("Please upload a file");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await fetch("http://localhost:5000/upload-document", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();
            if (data.success) {
                alert("File uploaded and processed successfully.");
                setExtractedContent(data.extracted_content);  // Store extracted content
                setUploadSuccess(true);
            } else {
                alert("Upload failed: " + data.message);
            }
        } catch (error) {
            console.error("Error uploading file:", error);
            alert("Something went wrong while uploading.");
        }
    };

    const handleUploadWithModel = async () => {
        if (!file || !modelFile) {
            alert("Please upload both document and model question paper");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);
        formData.append("modelFile", modelFile);

        try {
            const response = await fetch("http://localhost:5008/upload-document-model", {
                method: "POST",
                body: formData,
            });

            const data = await response.json();
            if (data.success) {
                alert("Files uploaded and processed successfully.");
                navigate("/questionanalysis", { state: { file, modelFile } });
            } else {
                alert("Upload failed: " + data.message);
            }
        } catch (error) {
            console.error("Error uploading files:", error);
            alert("Something went wrong while uploading.");
        }
    };

    const goToSubjective = () => {
        navigate("/subjective", { state: { content: extractedContent } });  // Pass content
    };

    const goToObjective = () => {
        navigate("/objective", { state: { content: extractedContent } });  // Pass content
    };

    const toggleProfile = () => {
        setShowProfile(!showProfile);
    };

    const handleLogout = () => {
        alert("Logging out...");
        navigate("/login");
    };

    return (
        <div className="dashboard-container">
            <nav className="navbar">
                <div className="logo">AI Question Generator</div>
                <ul className="nav-links">
                    <li><a href="#dashboard">Dashboard</a></li>
                    <li><a href="#features">Features</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#contact">Contact</a></li>
                    <li>
                        <button className="prev-upload-btn" onClick={() => navigate('/previouslyuploaded')}>
                            Previously Uploaded
                        </button>
                    </li>
                </ul>
                <div className="user-profile" onClick={toggleProfile}>
                    <img src="https://via.placeholder.com/35" alt="User" className="profile-icon" />
                    {showProfile && (
                        <div className="profile-dropdown">
                            <p><strong>Name:</strong> vetri</p>
                            <p><strong>Email:</strong> vetrivel8742@gmail.com</p>
                            <button className="logout-btn" onClick={handleLogout}>Logout</button>
                        </div>
                    )}
                </div>
            </nav>

            <section id="dashboard" className="hero">
                <h1>Welcome to Your AI Question Generator</h1>
                <p>Upload documents and generate questions.</p>
            </section>

            <section className="upload-container">
                {!uploadSuccess ? (
                    <>
                        <h2>Upload Document</h2>
                        <h4 style={{ color: "red" }}>!All document types supported.</h4>

                        <div className="upload-box">
                            <h3>Upload Educational Document</h3>
                            <input type="file" accept=".pdf,.doc,.docx,.txt,.ppt" onChange={handleFileChange} />
                            <button className="upload-btn" onClick={handleUpload}>Upload & Proceed</button>
                        </div>

                        <div className="upload-box">
                            <h3>Upload Document & Model Question Paper</h3>
                            <input type="file" accept=".pdf,.doc,.docx,.txt,.ppt" onChange={handleFileChange} />
                            <input type="file" accept=".pdf,.doc,.docx,.txt,.ppt" onChange={handleModelFileChange} />
                            <button className="upload-btn" onClick={handleUploadWithModel}>Upload Both & Proceed</button>
                        </div>
                    </>
                ) : (
                    <>
                        <h2>Select Question Type</h2>
                        <p style={{ marginBottom: "15px" }}>Choose how you'd like to generate questions</p>
                        <div className="question-type-buttons">
                            <button className="upload-btn" onClick={goToSubjective}>Subjective</button>
                            <button className="upload-btn" onClick={goToObjective}>Objective</button>
                        </div>
                    </>
                )}
            </section>

            <section id="features" className="features">
                <h2>Key Features</h2>
                <div className="feature-list">
                    <div className="feature-item">📄 Upload PDFs, DOCX, or TXT</div>
                    <div className="feature-item">🤖 AI-Generated Questions in Seconds</div>
                    <div className="feature-item">🔒 Secure User Authentication</div>
                    <div className="feature-item">📚 Supports Multiple Subjects</div>
                </div>
            </section>

            <section id="about" className="about">
                <h2>About Us</h2>
                <p style={{ color: 'black' }}>
                    Our AI-driven platform helps educators generate customized question papers efficiently. 
                    Powered by a large language model, we ensure accurate and diverse questions from your content.
                </p>
            </section>

            <section id="contact" className="contact">
                <h2>Contact Us</h2>
                <p style={{ color: 'black' }}>📧 Email: support@qpgenerator.com</p>
                <p style={{ color: 'black' }}>📞 Phone: +91 6385739280</p>
            </section>

            <footer className="footer">
                <p style={{ color: 'white' }}>© 2025 AI Question Paper Generator. All Rights Reserved.</p>
            </footer>
        </div>
    );
}

export default Dashboard;
