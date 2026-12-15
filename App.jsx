import React, { useState } from 'react';
import AboutUs from './AboutUs';
import ProductList from './ProductList';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStartedClick = () => {
    setShowProductList(true);
  };

  const handleHomeClick = () => {
    setShowProductList(false);
  };

  return (
    <div className="app-wrapper">
      {!showProductList ? (
        <div className="landing-page">
          <div className="landing-content">
            <div className="landing-hero">
              <h1>Paradise Nursery</h1>
              <p>Where Green Meets Serenity</p>
              <button
                type="button"
                className="get-started-btn"
                onClick={handleGetStartedClick}
              >
                Get Started
              </button>
            </div>
            <AboutUs />
          </div>
        </div>
      ) : (
        <ProductList onHomeClick={handleHomeClick} />
      )}
    </div>
  );
}

export default App;