import type { City } from "../types/city";
import type { CostBreakdown } from "../types/cost";

const REGION_MULTIPLIER: Record<string, number> = {
  Norte: 0.85,
  Nordeste: 0.8,
  Centro_Oeste: 0.95,
  Sudeste: 1.15,
  Sul: 1.05,
};

function normalizeRegion(region: string) {
  return region.replace("-", "_");
}

export function getCostBreakdown(city: City): CostBreakdown {
  const multiplier =
    REGION_MULTIPLIER[normalizeRegion(city.region)] ?? 1;

  // valores base (Brasil médio)
  const base = {
    housing: 1200,
    food: 600,
    transport: 300,
    leisure: 400,
    education: 350,
  };

  const housing = base.housing * multiplier;
  const food = base.food * multiplier;
  const transport = base.transport * multiplier;
  const leisure = base.leisure * multiplier;
  const education = base.education * multiplier;

  const total =
    housing + food + transport + leisure + education;

  return {
    housing,
    food,
    transport,
    leisure,
    education,
    total,
  };
}

export function compareTotal(a: CostBreakdown, b: CostBreakdown) {
  return ((a.total - b.total) / b.total) * 100;
}
