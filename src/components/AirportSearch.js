import { useState } from "react";

export default function AirportSearch({ airports, onSelect }) {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    const airport = airports.find((a) => a.station_id === query.toUpperCase());
    if (airport) {
      onSelect(airport);
    }
  };

  return (
    <div className="searchBox">
      <input
        placeholder="Search Airport (e.g. KJFK)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Go</button>
    </div>
  );
}
