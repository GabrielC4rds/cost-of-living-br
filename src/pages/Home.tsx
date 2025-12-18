// src/pages/Home.tsx
import { useEffect, useState } from "react";
import { fetchCities } from "../services/ibge";
import type { City } from "../types/city";
import { CitySelect } from "../components/CitySelect";
import { ComparisonCard } from "../components/ComparisonCard";
import {
  getCostBreakdown,
  compareTotal,
} from "../utils/cost";

export function Home() {
  const [cities, setCities] = useState<City[]>([]);
  const [cityA, setCityA] = useState<City | undefined>();
  const [cityB, setCityB] = useState<City | undefined>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCities()
      .then((data) => setCities(data))
      .catch(() => setCities([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Carregando cidades...</p>;
  if (!cities.length) return <p>Não foi possível carregar as cidades.</p>;

  const costA = cityA ? getCostBreakdown(cityA) : undefined;
  const costB = cityB ? getCostBreakdown(cityB) : undefined;

  return (
    <div style={{ padding: 32 }}>
      <h1>Quanto custa morar em?</h1>

      <CitySelect
        cities={cities}
        value={cityA}
        onChange={setCityA}
        label="Cidade A"
      />

      <CitySelect
        cities={cities}
        value={cityB}
        onChange={setCityB}
        label="Cidade B"
      />

      {costA && (
        <ComparisonCard
          title={`${cityA?.name} - ${cityA?.uf}`}
          cost={costA}
        />
      )}

      {costB && (
        <ComparisonCard
          title={`${cityB?.name} - ${cityB?.uf}`}
          cost={costB}
        />
      )}

      {costA && costB && (
        <p>
          Diferença:{" "}
          <strong>
            {compareTotal(costA, costB).toFixed(1)}%
          </strong>
        </p>
      )}

      <small>
        * Valores estimados com base em dados públicos e comparativos.
      </small>
    </div>
  );
}
