const API_TOKEN = process.env.REACT_APP_AVWX_TOKEN;

export async function fetchMetar(airportCode) {
  const res = await fetch(
    `https://avwx.rest/api/metar/${airportCode}?token=${API_TOKEN}`,
  );

  if (!res.ok) {
    throw new Error("Failed to fetch weather");
  }

  return res.json();
}
