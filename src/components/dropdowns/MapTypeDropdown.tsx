import React, { type Dispatch, type SetStateAction } from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// eslint-disable-next-line
type Props = {
  mapType: string
  setMapType: Dispatch<SetStateAction<string>>
}

const types = [
    "clouds_new",
    "precipitation_new", 
    "pressure_new",
    "wind_new",
    "temp_new",
  ]

// eslint-disable-next-line
export default function MapTypeDropdownDropdown({mapType, setMapType}: Props) {
  return (
    <Select value={mapType}onValueChange={(value) => { if (value) setMapType(value)}}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Map Type" className="capitalize">
          {(value: string | null) => value?.split("_")[0]}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {types.map((type) => (
          <SelectItem key={type} value={type} className="capitalize">
            {type.split('_')[0]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}