import "./App.css";
import logo from "./assets/images/logo.svg";
import illustration from "./assets/images/illustration-dashboard.png";
import { useState } from "react";

function App() {
  const [email, setEmail] = useState("");

  const [error, setError] = useState(false);

  const [color, setColor] = useState("");

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setEmail(e.target.value);

    if (e.target.value !== "") {
      setError(false);
      setColor("");
      setMessage("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === "") {
      setError(true);
      setColor("red");
      setMessage("Whoops! It looks like you forgot to add your email");
    } else if (
      !email.match(/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/)
    ) {
      setError(true);
      setColor("red");
      setMessage("Please provide a valid email address");
    }
  };

  return (
    <div className="whole-screen">
      <div className="info">
        <img className="logo" src={logo} alt="logo" />
        <h1>
          We are launching <span>soon!</span>
        </h1>
        <p className="subscribe">Subscribe and get notified</p>
        <form onSubmit={handleSubmit}>
          <div className="input">
            <input
              style={{ borderColor: color }}
              type="email"
              name="email"
              value={email}
              placeholder="Your email address..."
              onChange={handleChange}
            />
            {error && (
              <div
                style={{
                  color: color,
                  fontSize: "10px",
                  paddingLeft: "20px",
                  marginTop: "5px",
                  fontStyle: "italic",
                  fontFamily: "Libre Franklin",
                }}
              >
                {message}
              </div>
            )}
          </div>
          <button type="submit">Notify Me</button>
        </form>
        <img className="illustration" src={illustration} alt="illustration" />
        <div className="social-media">
          <i className="fa-brands fa-facebook"></i>
          <i className="fa-brands fa-twitter"></i>
          <i className="fa-brands fa-instagram"></i>
        </div>
        <p className="Copyright">&copy; Copyright Ping. All rights reserved</p>
      </div>
    </div>
  );
}

export default App;
