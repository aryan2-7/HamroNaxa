import { useState, useEffect } from "react";
import { MapContainer, GeoJSON } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import mapStyle from "../utils/mapStyle";

function MyMaps() {
  const center = [27.6193, 85.5388];
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}tiles/14/12084/6883.json`)
      .then(response => response.json())
      .then(result => setData(result))
      .catch(error => console.error("Error loading map:", error));
  }, []);

  return (
    <MapContainer
      center={center}
      zoom={14}
      className="h-screen w-screen"
    >
      {data && <GeoJSON data={data} style={mapStyle} />}
    </MapContainer>
  );
}

export default MyMaps;