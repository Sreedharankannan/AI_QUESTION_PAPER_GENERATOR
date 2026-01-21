import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../Styles/Subjective.css";

function Subjective() {
    const location = useLocation();
    const navigate = useNavigate();

    const extractedContent = location.state?.content || ""; // Get content from state
    console.log("Extracted Content in Subjective Page:", extractedContent);
    const username = location.state?.username || "vetri";   // Default username

    const [numQuestions, setNumQuestions] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleSubmit = async () => {
        if (!numQuestions || isNaN(numQuestions) || numQuestions <= 0) {
            alert("Please enter a valid number of questions.");
            return;
        }

        if (!extractedContent) {
            setMessage("Error: No extracted content received.");
            return;
        }

        const payload = {
            username: username,
            type: "subjective",
            num_questions: numQuestions,
            content: extractedContent,
        };

        try {
            setIsLoading(true);
            const response = await fetch("http://localhost:5000/generate-questions-from-content", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await response.json();
            if (data.success) {
                setMessage("Subjective questions generated successfully.");
                navigate("/questionpaper", {
                    state: {
                        questions: data.questions,
                        type: "subjective",
                        fileName: "document"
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
        <div className="subjective-container">
            <h2>Generate Subjective Questions</h2>
            <p>Enter how many subjective questions you want to generate:</p>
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

export default Subjective;
