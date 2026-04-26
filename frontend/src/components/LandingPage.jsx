import React from 'react';
import './LandingPage.css';

const LandingPage = () => {
  const scrollToTop = () => {
    const container = document.querySelector('.scroll-container');
    if (container) {
      container.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="landing-page-container">
      {/* Header - Now Fixed */}
      <header className="landing-header">
        <button className="home-btn" onClick={scrollToTop} aria-label="Home">
          <div className="home-icon">
            <div className="home-icon-line"></div>
          </div>
          HOME
        </button>
        <div className="logo-center">
          RECYC_W
        </div>
      </header>

      {/* Central Glowing Orb (Globe substitute) */}
      <div className="glowing-orb">
        <div className="orbit-line" style={{ animationDuration: '40s' }}></div>
        <div className="orbit-line" style={{ 
          width: 'calc(100% + 120px)', height: 'calc(100% + 120px)', animationDuration: '80s', animationDirection: 'reverse' 
        }}></div>
      </div>

      {/* Main Content */}
      <main className="landing-content">
        <h1 className="title-text">
          Smarter waste.<br/>Cleaner space.
        </h1>
      </main>

      {/* Scroll Indicator replacing button */}
      <div className="scroll-indicator">
        <div className="mouse-icon">
          <div className="mouse-wheel"></div>
        </div>
        <span>SCROLL DOWN</span>
      </div>

      {/* Bottom Layout Elements */}
      <div className="paragraph-text">
        Across 2025, RECYC_W brings innovation and smart logistics together to explore the future of city sanitation — from sensor-equipped deep-bins to dynamic routing frameworks. Relive the moments when curiosity turned into connection, and data into lasting environmental impact.
      </div>

      <div className="nav-links">
        <span>©2025 RECYC_W</span>
        <span>TERMS & CONDITIONS</span>
        <span>PRIVACY POLICY</span>
        <span>SHARE ↗</span>
      </div>
    </div>
  );
};

export default LandingPage;
