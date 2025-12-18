import type { CostBreakdown } from "../types/cost";

interface Props {
  title: string;
  cost: CostBreakdown;
}

export function ComparisonCard({ title, cost }: Props) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 16 }}>
      <h3>{title}</h3>

      <ul>
        <li>🏠 Moradia: R$ {cost.housing.toFixed(0)}</li>
        <li>🛒 Alimentação: R$ {cost.food.toFixed(0)}</li>
        <li>🚗 Transporte: R$ {cost.transport.toFixed(0)}</li>
        <li>🎉 Lazer: R$ {cost.leisure.toFixed(0)}</li>
        <li>🎓 Educação: R$ {cost.education.toFixed(0)}</li>
      </ul>

      <strong>Total: R$ {cost.total.toFixed(0)}</strong>
    </div>
  );
}
