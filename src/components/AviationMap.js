import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-cluster";
import L from "leaflet";
import useWeather from "../hooks/useWeather";
import { getFlightCategoryColor } from "../utils/flightCategoryColor";
import Legend from "./Legend";
import LastUpdated from "./LastUpdated";

import "leaflet/dist/leaflet.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.css";
import "react-leaflet-cluster/dist/assets/MarkerCluster.Default.css";

const airports = [
  // North America
  { code: "KJFK", name: "New York JFK", lat: 40.6413, lon: -73.7781 },
  { code: "KLAX", name: "Los Angeles Intl", lat: 33.9416, lon: -118.4085 },
  { code: "KORD", name: "Chicago O'Hare", lat: 41.9742, lon: -87.9073 },
  { code: "CYYZ", name: "Toronto Pearson", lat: 43.6777, lon: -79.6248 },

  // Europe
  { code: "EGLL", name: "London Heathrow", lat: 51.47, lon: -0.4543 },
  { code: "LFPG", name: "Paris Charles de Gaulle", lat: 49.0097, lon: 2.5479 },
  { code: "EDDF", name: "Frankfurt Airport", lat: 50.0379, lon: 8.5622 },
  { code: "EHAM", name: "Amsterdam Schiphol", lat: 52.3105, lon: 4.7683 },

  // Middle East
  { code: "OMDB", name: "Dubai Intl", lat: 25.2532, lon: 55.3657 },
  { code: "OTHH", name: "Hamad Intl (Doha)", lat: 25.2736, lon: 51.6081 },

  // South Asia
  { code: "VIDP", name: "Delhi Intl", lat: 28.5562, lon: 77.1 },
  { code: "VABB", name: "Mumbai Intl", lat: 19.0896, lon: 72.8656 },

  // East Asia
  { code: "RJTT", name: "Tokyo Haneda", lat: 35.5494, lon: 139.7798 },
  { code: "ZBAA", name: "Beijing Capital", lat: 40.0799, lon: 116.6031 },
  { code: "RKSI", name: "Seoul Incheon", lat: 37.4602, lon: 126.4407 },

  // Southeast Asia
  { code: "WSSS", name: "Singapore Changi", lat: 1.3644, lon: 103.9915 },

  // Australia
  {
    code: "YSSY",
    name: "Sydney Kingsford Smith",
    lat: -33.9399,
    lon: 151.1753,
  },

  // Africa
  { code: "FAOR", name: "Johannesburg OR Tambo", lat: -26.1337, lon: 28.242 },

  // South America
  { code: "SBGR", name: "São Paulo Guarulhos", lat: -23.4356, lon: -46.4731 },
  { code: "SAEZ", name: "Buenos Aires Ezeiza", lat: -34.8222, lon: -58.5358 },
];

function createIcon(color) {
  return new L.DivIcon({
    html: `<div style="
      background:${color};
      width:14px;
      height:14px;
      border-radius:50%;
      border:2px solid white;
      box-shadow:0 0 4px rgba(0,0,0,0.4);
    "></div>`,
    className: "",
  });
}

export default function AviationMap() {
  const weatherData = useWeather(airports);

  const currentTime = new Date().toUTCString().split(" ")[4];

  return (
    <div style={{ position: "relative" }}>
      <MapContainer center={[20, 0]} zoom={2} style={{ height: "90vh" }}>
        {/* <TileLayer
          attribution="OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        /> */}
        <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />

        <MarkerClusterGroup chunkedLoading>
          {airports.map((airport) => {
            const weather = weatherData[airport.code];

            let color = "gray";

            if (weather?.flight_rules) {
              color = getFlightCategoryColor(weather.flight_rules);
            }

            return (
              <Marker
                key={airport.code}
                position={[airport.lat, airport.lon]}
                icon={createIcon(color)}
              >
                <Popup>
                  <b>{airport.name}</b>
                  <br />
                  ICAO: {airport.code}
                  <br />
                  Flight Category: {weather?.flight_rules || "Loading..."}
                  <br />
                  Temp: {weather?.temperature?.value ?? "--"} °C
                  <br />
                  Wind: {weather?.wind_speed?.value ?? "--"} kt
                  <br />
                  Visibility: {weather?.visibility?.value ?? "--"}
                </Popup>
              </Marker>
            );
          })}
        </MarkerClusterGroup>
      </MapContainer>

      <Legend />
      <LastUpdated time={currentTime} />
    </div>
  );
}
