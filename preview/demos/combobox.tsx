import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"

const cities = ["Amsterdam", "Berlin", "Copenhagen", "Dublin", "Lisbon", "Madrid", "Oslo"]

function CityList() {
  return (
    <>
      <ComboboxEmpty>No city found.</ComboboxEmpty>
      <ComboboxList>
        {(city: string) => (
          <ComboboxItem key={city} value={city}>
            {city}
          </ComboboxItem>
        )}
      </ComboboxList>
    </>
  )
}

export default function ComboboxDemo() {
  const anchor = useComboboxAnchor()
  return (
    <div className="flex w-full flex-wrap items-start gap-4">
      <Combobox items={cities}>
        <ComboboxInput aria-label="City" placeholder="Find a city" className="w-56" />
        <ComboboxContent>
          <CityList />
        </ComboboxContent>
      </Combobox>
      <Combobox items={cities} defaultValue="Lisbon">
        <ComboboxInput aria-label="City, with a clear button" showClear className="w-56" />
        <ComboboxContent>
          <CityList />
        </ComboboxContent>
      </Combobox>
      <Combobox items={cities} disabled>
        <ComboboxInput aria-label="City, disabled" placeholder="Disabled" disabled className="w-56" />
      </Combobox>
      <Combobox items={cities} multiple defaultValue={["Berlin", "Oslo"]}>
        <ComboboxChips ref={anchor} className="w-80">
          <ComboboxValue>
            {(chosen: string[]) => (
              <>
                {chosen.map((city) => (
                  <ComboboxChip key={city}>{city}</ComboboxChip>
                ))}
                <ComboboxChipsInput aria-label="Cities" placeholder="Add a city" />
              </>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <CityList />
        </ComboboxContent>
      </Combobox>
    </div>
  )
}
