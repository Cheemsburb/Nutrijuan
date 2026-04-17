import React from "react";
import "./App.css";

function App() {
  return (
    <div className="landing-container">
      {/* Navigation */}
      <nav className="navbar">
        <div className="logo">NutriJuan</div>
        <ul className="nav-links">
          <li>
            <a href="#features">Features</a>
          </li>
          <li>
            <a href="#mission">Our Mission</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <h1>Stop Guessing. Start Tracking Filipino Food Accurately.</h1>
          <p>
            Global apps lack accurate data for Filipino food. NutriJuan uses an
            AI Food Vision Scanner trained specifically on Philippine cuisine to
            calculate your macros from a single photo.
          </p>
          <div className="cta-group">
            <button className="btn-primary">Download Prototype</button>
            <button className="btn-secondary">Watch Demo</button>
          </div>
        </div>
        <div className="hero-image">
          {/* Placeholder for the app UI showing the Pritong Itlog scan */}
          <div className="phone-mockup">
            <img
              src="https://via.placeholder.com/250x500?text=NutriJuan+AI+Scanner"
              alt="NutriJuan App Interface"
            />
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section id="features" className="features-section">
        <h2>Why Choose NutriJuan?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>📸 AI Food Vision Scanner</h3>
            <p>
              Instantly calculate portion sizes and macronutrients for complex
              local dishes like Adobo or Pritong Itlog just by snapping a photo.
            </p>
          </div>
          <div className="feature-card">
            <h3>📍 Healthy Carinderia Map</h3>
            <p>
              An interactive GPS community map to discover affordable,
              health-conscious carinderias right in your neighborhood.
            </p>
          </div>
          <div className="feature-card">
            <h3>💪 Culturally-Rooted Fitness</h3>
            <p>
              Gain peace of mind knowing you can hit your fitness goals without
              abandoning your heritage and comfort foods.
            </p>
          </div>
        </div>
      </section>

      {/* Social Proof / Target Persona */}
      <section className="testimonial-section">
        <div className="testimonial-content">
          <p>
            "Current apps are too tedious and fail to provide local context.
            NutriJuan is the first app that actually understands my diet as a
            Filipino student balancing fitness and budget."
          </p>
          <span>- Miguel S., College Student & Fitness Enthusiast</span>
        </div>
      </section>

      {/* Footer & Contact */}
      <footer id="contact" className="footer">
        <h2>Ready to hit your macros with local flavors?</h2>
        <button className="btn-primary">Join the Waitlist</button>
        <div className="contact-info">
          <p>Email: hello@nutrijuan.ph</p>
          <p>Follow us on Facebook @NutriJuanApp</p>
        </div>
        <p className="copyright">
          © 2026 NutriJuan. Developed in Cabuyao City.
        </p>
      </footer>
    </div>
  );
}

export default App;
