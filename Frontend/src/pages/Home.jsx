import React from 'react';
import { Link } from 'react-router-dom';
import '../Styles/Home.css';

function HomePage() {
   
    return (
        <div className="home-container">
            {/* Navbar */}
            <nav className="navbar">
                <div className="logo">AI Question Generator</div>
                <ul className="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#features">Features</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#contact">Contact</a></li>
                    <li><Link to="/Login" className="login-btn">Login</Link></li>
                </ul>
            </nav>

            {/* Hero Section */}
            <section id="home" className="hero">
                <h1>AI-Powered Question Paper Generator</h1>
                <p>Effortlessly create customized question papers with AI in just minutes.</p>
                <Link to="/login" className="cta-btn">Get Started</Link>
            </section>

            {/* Features Section */}
            <section id="features" className="features">
                <h2>Key Features</h2>
                <div className="feature-list">
                    <div className="feature-item">📄 Upload PDFs, DOCX, or TXT</div>
                    <div className="feature-item">🤖 AI-Generated Questions in Seconds</div>
                    <div className="feature-item">🔒 Secure User Authentication</div>
                    <div className="feature-item">📚 Supports Multiple Subjects</div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="about">
                <h2>About Us</h2>
                <p style={{color:'black'}}>Our AI-driven platform is designed to assist educators in generating customized question papers efficiently. Leveraging OpenAI's powerful language model, our system ensures accurate and varied question generation based on uploaded content.</p>
            </section>

            {/* Contact Section */}
            <section id="contact" className="contact">
                <h2>Contact Us</h2>
                <p style={{color:'black'}}>📧 Email: support@qpgenerator.com</p>
                <p style={{color:'black'}}>📞 Phone: +91 6385739280</p>
            </section>

            {/* Footer */}
            <footer className="footer">
                <p style={{color:'white'}}>© 2025 AI Question Paper Generator. All Rights Reserved.</p>
            </footer>
        </div>
    );
}

export default HomePage;