import React, { useEffect, useState } from "react";
import "./Weatherapp.css";
import { FaSearch } from "react-icons/fa";

function Weatherapp() {
  const [city, setCity] = useState("");
  const [weatherdata, setWeatherdata] = useState({});
  const appid = "90dcc81046b74a81a5929732742ff7ed";

  const handlesearch = async (city) => {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${appid}`;
      const res = await fetch(url);
      const data = await res.json();
      console.log(data);
      const iconurl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
      setWeatherdata({
        humidity: data.main.humidity,
        pressure: data.main.pressure,
        temp: Math.floor(data.main.temp),
        windspeed: data.wind.speed,
        country: data.sys.country,
        cityname: data.name,
        icon: iconurl,
        description: data.weather[0].description,
      });
    } catch (error) {
      if (city === "") {
        alert("Please Enter City Name");
        return;
      } else {
        alert("City Not Found");
      }
    }
  };

  useEffect(() => {
    handlesearch("London");
  }, []);

  return (
    <div className="webbody">
      <div className="container">
        <h1>Weather App</h1>
        <div className="inputbox">
          <input
            type="text"
            className="searchbox"
            placeholder="Search"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <FaSearch className="searchbtn" onClick={() => handlesearch(city)} />
        </div>
        <div className="weatherinfo">
          <div className="info1">
            <img
              src={weatherdata.icon}
              alt="icon"
              style={{ height: "150px", width: "150px" }}
            />
            <p>{weatherdata.temp}°C</p>
          </div>
          <div className="info2">
            <div style={{ display: "flex", gap: "5px" }}>
              <p>{weatherdata.cityname}</p>
              <p>,</p>
              <p>{weatherdata.country}</p>
            </div>
            <p>{weatherdata.description}</p>
          </div>
          <div className="info3">
            <p>Humidity : {weatherdata.humidity}%</p>
            <p>Pressure : {weatherdata.pressure}</p>
            <p>Windspeed : {weatherdata.windspeed}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Weatherapp;
