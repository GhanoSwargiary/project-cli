import React from "react";
import './PageStyle/Home.css';
import Screenshot from '../assets/Screenshot 2025-10-05 213646.png';
export default function HomePage(){
    return(
        <div className="bg">
             <div className="container">
      {/* Left Side (Text) */}
      <div className="text-section">
        <h1>CLI AI Agent</h1>
        <p className="first-para">
          Your AI-powered Command Line Assistant that understands context,
          provides intelligent suggestions, and executes commands with precision.
        </p>
        <div className="buttons">
          <button className="green-btn">Get Started Free →</button>
          <button className="dark-btn">Try Demo</button>
        </div>
        <p className="small">✔ Free to start ✔ No credit card required</p>
      </div>

      {/* Right Side (Image) */}
      <div className="image-section">
        <img src={Screenshot} alt="Screenshot" />
      </div>
    </div>

        </div>
       
    );
}
