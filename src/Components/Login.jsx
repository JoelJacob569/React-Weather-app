import React, { useState } from "react";
import "./Weatherapp.css";
import { useNavigate } from "react-router-dom";
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const loginpage = () => {
    if (username === "admin" && password === "admin@123") {
      alert("Login Successful");
      navigate("/weather");
    } else {
      alert("Login Failed");
    }
  };
  return (
    <div className="webbody">
      <div className="logcon">
        <h1>Login Page</h1>
        <form>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              padding: "10px",
              margin: "10px",
              borderRadius: "10px",
              border: "1px solid grey",
              width: "80%",
            }}
          />
          <br />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              padding: "10px",
              margin: "10px",
              borderRadius: "10px",
              border: "1px solid grey",
              width: "80%",
            }}
          />
          <br />
          <button
            type="submit"
            onClick={() => loginpage()}
            style={{
              padding: "10px 20px",
              margin: "10px",
              borderRadius: "5px",
              border: "none",
              backgroundColor: "#007BFF",
              color: "white",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
