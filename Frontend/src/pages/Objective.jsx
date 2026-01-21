import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../Styles/Objective.css";

function Objective() {
    const location = useLocation();
    const navigate = useNavigate();
    const extractedContent = location.state?.content;

    const [numQuestions, setNumQuestions] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleSubmit = async () => {
        if (!numQuestions || isNaN(numQuestions) || numQuestions <= 0) {
            alert("Please enter a valid number of questions.");
            return;
        }

        if (!extractedContent) {
            setMessage("No content available to generate questions.");
            return;
        }

        const payload = {
            username: "user1", // Update this dynamically in a real app
            type: "objective",
            num_questions: numQuestions,
            content: extractedContent,
        };

        try {
            setIsLoading(true);
            const response = await fetch("http://localhost:5000/generate-questions-from-content", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const data = await response.json();
            if (data.success) {
                setMessage("Objective questions generated successfully.");

                // Navigate to Questionpaper page with questions
                navigate("/Questionpaper", {
                    state: {
                        questions: data.questions,
                        numQuestions: numQuestions,
                        type: "objective",
                        fileName: "my_file" // ➡️ optional or replace with uploaded file name
                    }
                });
            } else {
                setMessage("Failed to generate questions: " + data.message);
            }
        } catch (error) {
            console.error("Error:", error);
            setMessage("Something went wrong while generating questions.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="objective-container">
            <h2>Generate Objective Questions</h2>
            <p>Enter how many objective questions you want to generate:</p>
            <input
                type="number"
                value={numQuestions}
                onChange={(e) => setNumQuestions(e.target.value)}
                placeholder="Number of Questions"
                min="1"
                className="input-box"
            />
            <button className="submit-btn" onClick={handleSubmit} disabled={isLoading}>
                {isLoading ? "Generating..." : "Generate"}
            </button>
            {message && <p className="message">{message}</p>}
        </div>
    );
}

export default Objective;
