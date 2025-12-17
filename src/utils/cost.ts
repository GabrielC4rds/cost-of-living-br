import { COST_INDEX } from "../data/costIndex";
import type { City } from "../types/city";

//API simulated
const BASE_INDEX = 100;

const REGION_INDEX: Record<string, number> = {
  Norte: 90,
  Nordeste: 85,
  "Centro-Oeste": 95,
  Sudeste: 115,
  Sul: 105,
};

const STATE_ADJUSTMENT: Record<string, number> = {
  SP: 10,
  RJ: 8,
  DF: 12,
  SC: 5,
  PR: 4,
  RS: 4,
  MG: 3,
  BA: -2,
  PE: -3,
  CE: -4,
  PA: -3,
  AM: -2,
};

const CAPITALS = [
  "São Paulo",
  "Rio de Janeiro",
  "Belo Horizonte",
  "Brasília",
  "Salvador",
  "Fortaleza",
  "Recife",
  "Curitiba",
  "Porto Alegre",
  "Manaus",
  "Belém",
];

//Functions
/**
 * Ajuste capital vs interior
 */
function capitalAdjustment(cityName: string): number {
  return CAPITALS.includes(cityName) ? 12 : -5;
}

/**
 * Índice estimado de custo de vida
 */
export function getCostIndex(city: City): number {
  const regionBase = REGION_INDEX[city.region] ?? BASE_INDEX;
  const stateAdjust = STATE_ADJUSTMENT[city.uf] ?? 0;
  const capitalAdjust = capitalAdjustment(city.name);

  const index =
    BASE_INDEX +
    (regionBase - BASE_INDEX) +
    stateAdjust +
    capitalAdjust;

  return Math.round(index);
}

/**
 * Comparação percentual entre duas cidades
 */
export function compareCost(a: number, b: number): number {
  return ((a - b) / b) * 100;
}