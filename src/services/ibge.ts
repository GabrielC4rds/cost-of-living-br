import type { City } from "../types/city";

const URL =
  "https://servicodados.ibge.gov.br/api/v1/localidades/municipios";

export async function fetchCities(): Promise<City[]> {
  const response = await fetch(URL);

  if (!response.ok) {
    throw new Error("Erro ao buscar cidades");
  }

  const data = await response.json();

  return data
    .map((city: any): City | null => {
      try {
        const uf =
          city.microrregiao?.mesorregiao?.UF?.sigla ??
          city["regiao-imediata"]?.["regiao-intermediaria"]?.UF?.sigla;

        const region =
          city.microrregiao?.mesorregiao?.UF?.regiao?.nome ??
          city["regiao-imediata"]?.["regiao-intermediaria"]?.UF?.regiao?.nome;

        if (!uf || !region) return null;

        return {
          id: String(city.id),
          name: city.nome,
          uf,
          region,
        };
      } catch {
        return null;
      }
    })
    .filter(Boolean) as City[];
}
