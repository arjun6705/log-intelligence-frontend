import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    navigate(`/search?source=${source}&destination=${destination}&date=${date}`);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Bus Ticket Booking</h1>
      <input
        type="text"
        placeholder="Source"
        value={source}
        onChange={(e) => setSource(e.target.value)}
      />
      <input
        type="text"
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <button onClick={handleSearch}>Search Buses</button>
    </div>
  );
}

export default Home;
