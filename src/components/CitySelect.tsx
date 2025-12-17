import type { City } from "../types/city";

interface Props {
  cities: City[];
  value?: string;
  onChange: (id: string) => void;
}

export function CitySelect({ cities, value, onChange }: Props) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">Selecione uma cidade</option>
      {cities.map((city) => (
        <option value={city.id}>
          {city.name} - {city.uf}
        </option>
      ))}
    </select>
  );
}
