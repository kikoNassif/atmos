import React from 'react'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import type { Coords } from '../types'

// eslint-disable-next-line
type Props = {
  coords: Coords
  onMapClick: (lat: number, lon: number) => void
}

// eslint-disable-next-line
export default function Map({ coords, onMapClick }: Props) {
  const {lat, lon} = coords
  return (
    <MapContainer 
      center={[lat, lon]} 
      zoom={5} 
      scrollWheelZoom={false} 
      style={{width: '700px', height: '500px'}}
    >
      <MapClick onMapClick={onMapClick}/>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[lat, lon]} />
    </MapContainer>
  )
}

function MapClick({
  onMapClick
}: {
  onMapClick: (lat: number, lon: number) => void
}) {
    const map = useMap()

    map.on("click", (e) => {
      const { lat, lng } = e.latlng
      map.panTo([lat, lng])
      onMapClick(lat,lng)
    })

    return null
}