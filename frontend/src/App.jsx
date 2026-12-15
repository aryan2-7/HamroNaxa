import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import 'leaflet/dist/leaflet.css'
import { MapContainer, TileLayer } from "react-leaflet";

function myMaps() {
  return (
    <MapContainer center = {[27.6193, 85.5388]} zoom={14} className="h-screen w-screen">
      <TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
    </MapContainer>
  );
  
}

export default myMaps;
