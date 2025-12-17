// src/pages/Home.tsx
import { useEffect, useState } from "react";
import { fetchCities } from "../services/ibge";
import type { City } from "../types/city";
import { CitySelect } from "../components/CitySelect";
import { ComparisonCard } from "../components/ComparisonCard";
import { getCostIndex, compareCost } from "../utils/cost";

export function Home() {
  const [cities, setCities] = useState<City[]>([]);
  const [cityA, setCityA] = useState<string>();
  const [cityB, setCityB] = useState<string>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCities()
      .then((data) => setCities(data.slice(0, 500)))
      .catch(() => setCities([]))
      .finally(() => setLoading(false));
  }, []);

  const cityObjA = cities.find((c) => c.id === cityA);
  const cityObjB = cities.find((c) => c.id === cityB);

  const indexA = cityObjA ? getCostIndex(cityObjA) : undefined;
  const indexB = cityObjB ? getCostIndex(cityObjB) : undefined;

  console.log("Cities loaded:", cities.length);
  console.log("City A:", cityA, indexA);

  if (loading) return <p>Carregando cidades...</p>;
  if (!cities.length) return <p>Não foi possível carregar as cidades.</p>;

  return (
    <div style={{ padding: 32 }}>
      <h1>Quanto custa morar em?</h1>

      <CitySelect
        cities={cities}
        value={cityA}
        onChange={(id) => setCityA(id || undefined)}
      />

      <CitySelect
        cities={cities}
        value={cityB}
        onChange={(id) => setCityB(id || undefined)}
      />

      {indexA !== undefined && (
        <ComparisonCard title="Cidade A" index={indexA} />
      )}

      {indexB !== undefined && (
        <ComparisonCard title="Cidade B" index={indexB} />
      )}

      {indexA !== undefined && indexB !== undefined && (
        <p>
          Diferença:{" "}
          <strong>{compareCost(indexA, indexB).toFixed(1)}%</strong>
        </p>
      )}

      <small>
        * Valores estimados com base em dados públicos e comparativos.
      </small>
    </div>
  );
}

