import React from "react";
import "./Weatherapp.css";
import { FaSearch } from "react-icons/fa";

function Weatherapp() {
  return (
    <div className="webbody">
      <div className="container">
        <h1>Weather App</h1>
        <input type="text" placeholder="Search" className="searchbox"></input>
        <button className="searchbtn">
          <FaSearch />
        </button>
      </div>
    </div>
  );
}

export default Weatherapp;
