import { useState } from "react";
import "./index.css";
import weatherData from "./WeatherData";

function App() {
  const [selectedCity, setSelectedCity] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sortType, setSortType] = useState("none");
  const [dark, setDark] = useState(false);

  const indiaCities = ["Mumbai","Pune","Delhi","Nagpur","Hyderabad","Chennai","Bangalore","Kolkata","Jaipur","Ahmedabad","Surat","Indore","Bhopal","Lucknow","Patna","Ranchi","Goa","Bhubaneswar","Guwahati","Shimla"];

  // Filtering
  let filtered = weatherData.cities.filter((c) =>
    c.city.toLowerCase().includes(search.toLowerCase())
  );

  if (filter === "India") {
    filtered = filtered.filter((c) => indiaCities.includes(c.city));
  } else if (filter === "World") {
    filtered = filtered.filter((c) => !indiaCities.includes(c.city));
  }

  // Sorting
  if (sortType === "temp") {
    filtered.sort((a, b) => b.temperature - a.temperature);
  } else if (sortType === "humidity") {
    filtered.sort((a, b) => parseInt(b.humidity) - parseInt(a.humidity));
  } else if (sortType === "wind") {
    filtered.sort((a, b) => parseInt(b.wind) - parseInt(a.wind));
  }

  return (
    <div className={dark ? "app dark" : "app"}>
      <header>
        <h1>Weather Dashboard</h1>
        <button className="theme" onClick={() => setDark(!dark)}>
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      {/* Search + Filter + Sort */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>India</option>
          <option>World</option>
        </select>

        <select onChange={(e) => setSortType(e.target.value)}>
          <option value="none">Sort By</option>
          <option value="temp">Temperature</option>
          <option value="humidity">Humidity</option>
          <option value="wind">Wind Speed</option>
        </select>
      </div>

      {/* Grid Cards */}
      <div className="grid">
        {filtered.map((city, index) => (
          <div key={index} className="card" onClick={() => setSelectedCity(city)}>
            <h3>{city.city}</h3>
            <h2>{city.temperature}°C</h2>
            <p>{city.condition}</p>
          </div>
        ))}
      </div>

      {/* Details Popup */}
      {selectedCity && (
        <div className="details">
          <h2>{selectedCity.city} Weather Details</h2>
          <p>Temperature: {selectedCity.temperature}°C</p>
          <p>Feels Like: {selectedCity.feels_like}°C</p>
          <p>Humidity: {selectedCity.humidity}</p>
          <p>Wind: {selectedCity.wind}</p>
          <p>Visibility: {selectedCity.visibility}</p>
          <p>Pressure: {selectedCity.pressure}</p>
          <button className="close" onClick={() => setSelectedCity(null)}>Close</button>
        </div>
      )}
    </div>
  );
}

export default App;
