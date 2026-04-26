import React from 'react';
import MapView from './components/MapView';
import LandingPage from './components/LandingPage';
import FeaturesSection from './components/FeaturesSection';
import './index.css';
import './App.css';

function App() {
  return (
    <div className="scroll-container">
      <section className="scroll-section" id="hero">
        <LandingPage />
      </section>
      
      <section className="scroll-section" id="features">
        <FeaturesSection />
      </section>

      <section className="scroll-section" id="map">
        <MapView />
      </section>
    </div>
  );
}

export default App;