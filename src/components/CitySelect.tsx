import type { City } from "../types/city";

interface Props {
  cities: City[];
  value?: City;
  onChange: (city?: City) => void;
  placeholder?: string;
  label?: string;
}

export function CitySelect({
  cities,
  value,
  onChange,
  placeholder = "Selecione uma cidade",
}: Props) {
  return (
    <select
      value={value?.id ?? ""}
      onChange={(e) => {
        const selectedCity = cities.find(
          (city) => city.id === e.target.value
        );
        onChange(selectedCity);
      }}
    >
      <option value="">{placeholder}</option>

      {cities.map((city) => (
        <option key={city.id} value={city.id}>
          {city.name} - {city.uf}
        </option>
      ))}
    </select>
  );
}
