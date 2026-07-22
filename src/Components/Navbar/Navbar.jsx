import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [showForm, setShowForm] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  // OPEN LOGIN
  const openLogin = () => {
    setShowForm(true);
    setIsLogin(true);
  };

  return (
    <>
      {/* NAVBAR */}
      <div className="nav-wrapper">
        <div className="nav-box">
          {/* LOGO */}
          <div className="logo">✈️</div>

          {/* LINKS */}
          <div className="nav-links">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
            <a href="#">Saved Trips</a>
          </div>

          {/* LOGIN BUTTON */}
          <button className="login-btn" onClick={openLogin}>
            Login
          </button>
        </div>
      </div>

      {/* POPUP */}
      {showForm && (
        <div className="popup">
          <div className="form-box">
            {/* CLOSE BUTTON */}
            <button className="close-btn" onClick={() => setShowForm(false)}>
              ✖
            </button>

            {/* TITLE */}
            <h2>{isLogin ? "Log In" : "Sign Up"}</h2>

            {/* SIGN UP FORM */}
            {!isLogin && (
              <>
                <input type="text" placeholder="First Name" />

                <input type="text" placeholder="Last Name" />

                <input type="email" placeholder="Email" />

                <input type="password" placeholder="Password" />

                <input type="tel" placeholder="Mobile Number" />

                <button className="submit-btn">Sign Up</button>

                <p>
                  Already have an account?{" "}
                  <span onClick={() => setIsLogin(true)}>Log In</span>
                </p>
              </>
            )}

            {/* LOGIN FORM */}
            {isLogin && (
              <>
                <input type="email" placeholder="Email" />

                <input type="password" placeholder="Password" />

                <button className="submit-btn">Log In</button>

                <p>
                  Don’t have an account?{" "}
                  <span onClick={() => setIsLogin(false)}>Sign Up</span>
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
