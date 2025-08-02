import React, { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import "./Vibenest.css";
import img1 from './images/img1.png';
import img2 from './images/img2.png';
import img3 from './images/img3.png';
import img4 from './images/img4.png';
import img5 from './images/img5.png';
import logo from './images/logo.png';

const VibeNest = ({ onNavigate }) => {
  const imageArray = [img1, img2, img3, img4, img5];
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
  const interval = setInterval(() => {
    setImageIndex((prevIndex) => (prevIndex + 1) % imageArray.length);
  }, 3000);
  return () => clearInterval(interval);
}, [imageArray.length]);


  return (
    <>
      <nav>
        <div className="logo">
          <img src={logo} alt="VibeNest Logo" />
          <span>VibeNest</span>
        </div>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About Us</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#quiz">Quiz</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section id="home" className="hero">
        <div className="hero-text">
          <h1>VibeNest</h1>
          <p>Your Next Roommate, Just One Voice Away</p>
          <h3>SMART. SAFE. SEAMLESS.</h3>
          <button
                    onClick={() => {
                      sessionStorage.removeItem("user");
                      onNavigate("login");
                    }}
                    className="btn btn-primary"
                  >
                    Get Matched
                  </button>

        </div>
        <div className="hero-img">
          <img src={imageArray[imageIndex]} alt="Roommates" />
        </div>
      </section>

      <section id="about" className="about">
        <h2>About Us</h2>
        <p>
          We are building a platform designed especially for women to find safe, compatible roommates.
          At VibeNest, we prioritize your comfort, safety, and lifestyle preferences. Our goal is to make
          your roommate search not just easy, but empowering.
        </p>
        <div className="info-section">
          <div className="info-box">
            <h2>Our Mission</h2>
            <p>To create a safe and empowering space for women to find compatible roommates and housing with complete peace of mind.</p>
          </div>
          <div className="info-box">
            <h2>Our Vision</h2>
            <p>To become the most trusted roommate matching platform for women, redefining urban living through empathy, safety, and technology.</p>
          </div>
          <div className="info-box">
            <p>"We started VibeNest after realizing how hard it was to find safe and understanding roommates as women in metro cities. Our goal is to remove that fear and bring ease to this journey."</p>
            <p className="quote-author">– The VibeNest Team</p>
          </div>
        </div>
        <div className="core-values">
          <div>
            <i className="fa-solid fa-shield-heart"></i>
            <h4>Safety First</h4>
            <p>Everything we do prioritizes the safety and comfort of our users.</p>
          </div>
          <div>
            <i className="fa-solid fa-handshake"></i>
            <h4>Trust & Transparency</h4>
            <p>We believe trust is the foundation of every good roommate match.</p>
          </div>
          <div>
            <i className="fa-solid fa-heart"></i>
            <h4>Empathy</h4>
            <p>We listen, understand, and design for what women truly need.</p>
          </div>
        </div>
      </section>

      <section className="metrics">
        <h2>Our Impact</h2>
        <div className="metric-stats">
          <div><h3>500+</h3><p>Roommate Matches</p></div>
          <div><h3>100%</h3><p>Women-Led Support</p></div>
          <div><h3>4.9★</h3><p>User Ratings</p></div>
        </div>
      </section>

      <section id="features" className="features">
        <h2>Features</h2>
        <div className="feature-list">
          <div className="feature-item">
            <i className="fa-solid fa-user-cog"></i>
            <h3>Personalized Matching</h3>
            <p>Smart algorithm based on lifestyle, habits, and routines.</p>
          </div>
          <div className="feature-item">
            <i className="fa-solid fa-shield-halved"></i>
            <h3>Verified Profiles</h3>
            <p>ID-verified roommates for authenticity and safety.</p>
          </div>
          <div className="feature-item">
            <i className="fa-solid fa-comments"></i>
            <h3>In-App Chat</h3>
            <p>Secure and private communication before connecting.</p>
          </div>
          <div className="feature-item">
            <i className="fa-solid fa-house"></i>
            <h3>Room & Area Filters</h3>
            <p>Filter by location, rent range, and room type easily.</p>
          </div>
          <div className="feature-item">
            <i className="fa-solid fa-venus"></i>
            <h3>Women-Centric Design</h3>
            <p>Focus on privacy, comfort, and women’s safety.</p>
          </div>
          <div className="feature-item">
            <i className="fa-solid fa-heart"></i>
            <h3>Compatibility Score</h3>
            <p>Instant compatibility match based on answers.</p>
          </div>
          <div className="feature-item">
            <i className="fa-solid fa-headset"></i>
            <h3>Support & Feedback</h3>
            <p>24/7 support for concerns, safety tips & help.</p>
          </div>
        </div>
      </section>

      <section id="quiz" className="quiz">
  <h2>Find Your Roommate Match</h2>
  <p>Take a quick quiz to discover your ideal roommate based on your habits, preferences, and lifestyle.</p>
  <div className="quiz-card">
    <Link to="/quiz">
      <div className="flip-card">
        <div className="front">Are you an early bird or night owl?</div>
        <div className="back">Start Quiz</div>
      </div>
    </Link>
  </div>
</section>

      <section id="contact" className="contact">
        <h2>Contact Us</h2>
        <p>
          Reach out to us at <strong>support@vibenest.com</strong> or call <strong>+91 9876543210</strong><br /><br />
          Follow us on:
          <a href="https://instagram.com/vibenest" target="_blank" rel="noopener noreferrer">Instagram</a> |
          <a href="https://twitter.com/vibenest" target="_blank" rel="noopener noreferrer">Twitter</a> |
          <a href="https://linkedin.com/company/vibenest" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </p>
      </section>

      <footer>
        &copy; 2025 VibeNest. All rights reserved.
      </footer>
    </>
  );
};

export default VibeNest;