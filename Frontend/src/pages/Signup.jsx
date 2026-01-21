import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/Signup.css"; // Import CSS

function Signup() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [retypePassword, setRetypePassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== retypePassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/signup", { // Updated to call Python backend
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, email, password }), // Send data to backend
            });

            const data = await response.json();
            if (data.success) {
                alert("Signup successful!");
                navigate("/login");
            } else {
                alert(data.message);
            }
        // eslint-disable-next-line no-unused-vars
        } catch (error) {
            alert("Error during signup. Try again.");
        }
    };

    return (
        <div className="signup-page">
            <div className="signup-container">
                <div className="signup-box">
                    <h2>Sign Up</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label>Username</label>
                            <input 
                                type="text" 
                                placeholder="Enter your username" 
                                value={username} 
                                onChange={(e) => setUsername(e.target.value)} 
                                required 
                            />
                        </div>
                        <div className="input-group">
                            <label>Email</label>
                            <input 
                                type="email" 
                                placeholder="Enter your email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                required 
                            />
                        </div>
                        <div className="input-group">
                            <label>Password</label>
                            <input 
                                type="password" 
                                placeholder="Enter your password" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required 
                            />
                        </div>
                        <div className="input-group">
                            <label>Retype Password</label>
                            <input 
                                type="password" 
                                placeholder="Confirm your password" 
                                value={retypePassword}
                                onChange={(e) => setRetypePassword(e.target.value)}
                                required 
                            />
                        </div>
                        <button type="submit" className="signup-btn">Sign Up</button>
                    </form>
                    <p className="login-link" style={{color:'black'}}>
                        Already have an account? <a href="/login">Login here!</a>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Signup;