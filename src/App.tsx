import { useState } from "react"
import Map from "./components/Map"
import CurrentWeather from "./components/cards/CurrentWeather"
import HourlyForecast from "./components/cards/HourlyForecast"
import DailyForecast from "./components/cards/DailyForecast"
import AdditionalInfo from "./components/cards/AdditionalInfo"
import type { Coords } from "./types"

function App() {
const [coords, setcoords] = useState<Coords>({lat: 25.27, lon: 55.29})

const onMapClick = (lat:number, lon:number) => {
  setcoords({lat, lon})
}

console.log(coords);

  return (
    <div className="flex flex-col gap-8">
      <Map coords={coords} onMapClick={onMapClick}/>
      <CurrentWeather coords={coords}/>
      <HourlyForecast coords={coords}/>
      <DailyForecast coords={coords}/>
      <AdditionalInfo coords={coords}/>
    </div>
  )
}

export default App