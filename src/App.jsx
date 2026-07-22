import React from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "./Components/Navbar/Navbar";

import travelImg from "./assets/travel.png";
import mapImg from "./assets/map.png";

import "./index.css";

const App = () => {

  const navigate = useNavigate();

  return (
    <div className="hero-bg">

      <div className="main-card">

        {/* NAVBAR */}
        <Navbar />

        {/* HERO SECTION */}
        <div className="hero-section">

          {/* LEFT SIDE */}
          <div className="hero-left">

            <h1>
              Your Next <span>Great</span> <br />
              <span>Adventure</span> Awaits
            </h1>

            {/* MAP */}
            <div className="map-box">
              <img src={mapImg} alt="map" />
            </div>

            {/* CUSTOMERS */}
            <div className="customers">

              <div className="avatars">
                <img src="https://i.pravatar.cc/40?img=1" alt="" />
                <img src="https://i.pravatar.cc/40?img=2" alt="" />
                <img src="https://i.pravatar.cc/40?img=3" alt="" />
                <img src="https://i.pravatar.cc/40?img=4" alt="" />
              </div>

              <div>
                ⭐⭐⭐⭐⭐
                <p>1,000+ customers joined</p>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="hero-right">

            {/* BUTTONS */}
            <div className="buttons">

              <button
                className="explore-btn"
                onClick={() => navigate("/tours")}
              >
                Explore Now
              </button>

              <button className="info-btn">
                More Info
              </button>

            </div>

            {/* TEXT */}
            <p className="hero-text">
              From hidden gems to iconic destinations —
              explore the world like never before with
              expert-planned escapes.
            </p>

            {/* TRAVEL IMAGE */}
            <div className="travel-image">
              <img src={travelImg} alt="travel" />
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default App;