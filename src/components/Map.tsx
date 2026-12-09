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
      className="isolate"
      center={[lat, lon]} 
      zoom={5} 
      scrollWheelZoom={false} 
      style={{width: '700px', height: '500px'}}
    >
      <MapClick onMapClick={onMapClick} coords={coords}/>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[lat, lon]} />
    </MapContainer>
  )
}

function MapClick({
  onMapClick,
  coords
}: {
  onMapClick: (lat: number, lon: number) => void
  coords: Coords
}) {
    const map = useMap()
    map.panTo([coords.lat, coords.lon])

    map.on("click", (e) => {
      const { lat, lng } = e.latlng
      onMapClick(lat,lng)
    })

    return null
}