import { useState, useEffect } from "react";
import { MapContainer, GeoJSON, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import mapStyle from "../utils/mapStyle";

const base = import.meta.env.BASE_URL

async function LoadTiles(zoom) {
  const response = await fetch(`${base}tiles/meta.json`) 

  if (!response.ok) {
        throw new Error(`Metadata error: ${response.status}`);
    }

  const MetData = await response.json()

  const locations = MetData.tiles[zoom];

  if (!locations) {
        throw new Error(`No tiles for zoom ${zoom}`);
    }

  const tiles = await Promise.all(
    locations.map(async (tile)=>{
      const TileResponse = await fetch(`${base}tiles/${zoom}/${tile}.json`)
      return TileResponse.json()
    })
  )
  return tiles;
}

function ZoomListener({ setZoom }) {
  const map = useMapEvents({
    zoomend: () => {
      const currentZoom = map.getZoom();

      console.log("Current Zoom:", currentZoom);

      if (currentZoom >= 16) {
        setZoom(16);
      } else if (currentZoom >= 14) {
        setZoom(14);
      } else {
        setZoom(12);
      }
    }
  });

  return null;
}




function MyMaps() {
  const center = [27.6193, 85.5388];
  const [data, setData] = useState(null);
  const [zoom, setZoom] = useState(12);

  useEffect(() => {
  let ignore = false;

  LoadTiles(zoom)
    .then(result => {
      if (ignore) return;

      const CombinedData = {
        type: "FeatureCollection",
        features: result.flatMap(tile => tile.features)
      };

      setData({
        zoom: zoom,
        geojson: CombinedData
      });
    })
    .catch(error => {
      if (!ignore) console.error("Error loading map:", error);
    });

    return () => {
      ignore = true;
    };
  }, [zoom]);
  

  return (
    <MapContainer
      center={center}
      zoom={12}
      minZoom={12}
      className="h-screen w-screen"
    >
      <ZoomListener setZoom={setZoom} />
      {data && <GeoJSON
      key={data.zoom}
      data={data.geojson} 
      style={mapStyle} />}
    </MapContainer>
  );
}

export default MyMaps;