import React from "react";
import { useLocation } from "react-router-dom";
import jsPDF from "jspdf";
import "../styles/Questionpaper.css";

function QuestionPaper() {
  const location = useLocation();
  const { questions, type, fileName = "Generated" } = location.state || {};

  if (!questions || !type) {
    return (
      <div className="question-paper-container">
        <h2>No question data found.</h2>
        <p>Please navigate here from the page generating questions.</p>
      </div>
    );
  }

  // Function to detect if a line already starts with a number (e.g., "1. ")
  const isNumbered = (line) => /^\d+\.\s/.test(line.trim());

  const formatQuestionBlock = (block, index) => {
    const lines = block.split("\n").filter(line => line.trim() !== "");
    const firstLine = lines[0];

    return (
      <div key={index} className="question-block">
        <p><strong>
          {isNumbered(firstLine) ? firstLine : `${index + 1}. ${firstLine}`}
        </strong></p>
        {lines.slice(1).map((line, subIdx) => (
          <p key={subIdx} style={{ marginLeft: "1rem" }}>{line}</p>
        ))}
      </div>
    );
  };

  const handleDownload = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text(`${type.toUpperCase()} Question Paper`, 20, 20);
    doc.setFontSize(12);

    let y = 30;
    if (Array.isArray(questions)) {
      questions.forEach((block, index) => {
        const lines = block.split("\n").filter(line => line.trim() !== "");
        const firstLine = lines[0];
        const numberedFirstLine = isNumbered(firstLine)
          ? firstLine
          : `${index + 1}. ${firstLine}`;
        const wrappedFirst = doc.splitTextToSize(numberedFirstLine, 180);

        wrappedFirst.forEach((txt) => {
          if (y > 270) {
            doc.addPage();
            y = 20;
          }
          doc.text(txt, 20, y);
          y += 10;
        });

        lines.slice(1).forEach((line) => {
          const wrapped = doc.splitTextToSize(line, 170);
          wrapped.forEach((txt) => {
            if (y > 270) {
              doc.addPage();
              y = 20;
            }
            doc.text(`   ${txt}`, 20, y);
            y += 10;
          });
        });
      });
    } else {
      const lines = doc.splitTextToSize(questions, 180);
      lines.forEach((txt) => {
        if (y > 270) {
          doc.addPage();
          y = 20;
        }
        doc.text(txt, 20, y);
        y += 10;
      });
    }

    doc.save(`${fileName}_${type}_questions.pdf`);
  };

  return (
    <div className="question-paper-container">
      <h2>{type.charAt(0).toUpperCase() + type.slice(1)} Question Paper</h2>
      <div className="question-box">
        {Array.isArray(questions)
          ? questions.map(formatQuestionBlock)
          : <p>{questions}</p>}
      </div>
      <button className="download-btn" onClick={handleDownload}>
        Download as PDF
      </button>
    </div>
  );
}

export default QuestionPaper;
