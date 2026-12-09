import React, { type Dispatch, type SetStateAction } from 'react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// eslint-disable-next-line
type Props = {
  location: string
  setLocation: Dispatch<SetStateAction<string>>
}

// eslint-disable-next-line
export default function LocationDropdown({location, setLocation}: Props) {
  const locations = [
    "Bangkok",
    "Tokyo",
    "Seoul",
    "Dubai",
    "Manila",
    "London",
    "New York",
    "Paris",
    "Berlin",
    "Madrid",
    "Rome",
    "Lisbon",
  ]
  return (
    <Select
      value={location}
      onValueChange={(value) => {
        if (value) setLocation(value)
      }}
    >
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Location" />
      </SelectTrigger>
      <SelectContent>
        {locations.map(city => (
          <SelectItem key={city} value={city}>
            {city}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}