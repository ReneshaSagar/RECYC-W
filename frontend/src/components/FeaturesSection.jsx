import React from 'react';
import './FeaturesSection.css';
import binImage from '../assets/bin_model.png';

const FeaturesSection = () => {
  return (
    <div className="features-container">
      
      {/* Left Side: Title and 3D Model */}
      <div className="features-left">
        <h2 className="features-title">
          WHAT<br/>
          <span className="highlight">IT DOES</span>
        </h2>
        <div className="bin-image-container">
          <img src={binImage} alt="RECYC-W Smart Bin" />
        </div>
      </div>

      {/* Right Side: Feature Boxes */}
      <div className="features-right">
        
        {/* Box 1 */}
        <div className="feature-box">
          <div className="corner corner-tl"></div>
          <div className="corner corner-br"></div>
          <div className="feature-heading">
            SMART RECOGNITION
          </div>
          <div className="feature-subheading">Advanced Optical Sensors</div>
          <div className="feature-description">
            Equipped with state-of-the-art camera systems and AI recognition, the bin instantly identifies the material composition of deposited items, ensuring zero contamination before sorting even begins.
          </div>
        </div>

        {/* Box 2 */}
        <div className="feature-box">
          <div className="corner corner-tl"></div>
          <div className="corner corner-br"></div>
          <div className="feature-heading">
            AUTONOMOUS SORTING
          </div>
          <div className="feature-subheading">Motorized Multi-Track System</div>
          <div className="feature-description">
            A dynamic internal routing mechanism automatically redirects identified items into their correct compartments. No manual separation is required by the user—just drop and go.
          </div>
        </div>

        {/* Box 3 */}
        <div className="feature-box">
          <div className="corner corner-tl"></div>
          <div className="corner corner-br"></div>
          <div className="feature-heading">
            MULTI-COMPARTMENT
          </div>
          <div className="feature-subheading">Clean, Segregated Collection</div>
          <div className="feature-description">
            Features separate, heavy-duty interior bins for Recyclables, Compost, and General Waste. Real-time fill-level sensors ping the central dashboard to trigger precise architectural routing for pickup.
          </div>
        </div>

      </div>
    </div>
  );
};

export default FeaturesSection;
