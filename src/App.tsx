import { Suspense, useState } from "react"
import Map from "./components/Map"
import CurrentWeather from "./components/cards/CurrentWeather"
import HourlyForecast from "./components/cards/HourlyForecast"
import DailyForecast from "./components/cards/DailyForecast"
import AdditionalInfo from "./components/cards/AdditionalInfo"
import type { Coords } from "./types"
import LocationDropdown from "./components/dropdowns/LocationDropdown"
import { useQuery } from "@tanstack/react-query"
import { getGeocode } from "./api"
import MapTypeDropdownDropdown from "./components/dropdowns/MapTypeDropdown"
import MapLegend from "./components/MapLegend"
import CurrentSkeleton from "./components/skeletons/CurrentSkeleton"
import DailySkeleton from "./components/skeletons/DailySkeleton"
import HourlySkeleton from "./components/skeletons/HourlySkeleton"
import AdditionalInfoSkeleton from "./components/skeletons/AdditionalInfoSkeleton"
import SidePanel from "./components/SidePanel"
import Hamburger from '/src/assets/hamburger.svg?react'

function App() {
  const [coordinates, setcoords] = useState<Coords>({lat: 25.27, lon: 55.29})
  const [location, setLocation] = useState('Dubai')
  const [mapType, setMapType] = useState('clouds_new')
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(true)

  const { data: geocodeData } = useQuery({
    queryKey: ['geocode', location],
    queryFn: () => getGeocode(location),
  })

  const onMapClick = (lat:number, lon:number) => {
    setcoords({lat, lon})
    setLocation('Custom')
  }

  const coords = location === 'Custom' 
  ? coordinates 
  : { lat: geocodeData?.[0].lat ?? 0, lon: geocodeData?.[0].lon ?? 0 }

  return (
    <>
      <div className="flex flex-col gap-8">
        <div className="flex gap-8">
          <div className="flex gap-4">
            <h1 className="text-2xl font-semibold">Location: </h1>
            <LocationDropdown location={location} setLocation={setLocation}/>
          </div>
          <div className="flex gap-4">
            <h1 className="text-2xl font-semibold">Map Type: </h1>
            <MapTypeDropdownDropdown mapType={mapType} setMapType={setMapType}/>
          </div>
          <button onClick={() => setIsSidePanelOpen(true)}>
            <Hamburger className="size-8 invert ml-auto"/>
          </button>
        </div>
        <div className="relative isolate">
          <Map coords={coords} onMapClick={onMapClick} mapType={mapType}/>
          <MapLegend mapType={mapType} />
        </div>
        <Suspense fallback={<CurrentSkeleton />}>
          <CurrentWeather coords={coords}/>
        </Suspense>
        <Suspense fallback={<HourlySkeleton />}>
          <HourlyForecast coords={coords}/>
        </Suspense>
        <Suspense fallback={<DailySkeleton />}>
          <DailyForecast coords={coords}/>
        </Suspense>
        <Suspense fallback={<AdditionalInfoSkeleton />}>
          <AdditionalInfo coords={coords}/>
        </Suspense>
      </div>
      <SidePanel coords={coords} isSidePanelOpen = {isSidePanelOpen} setIsSidePanelOpen = {setIsSidePanelOpen}/>
    </>
  )
}

export default App