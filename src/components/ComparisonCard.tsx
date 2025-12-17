// src/components/ComparisonCard.tsx
interface Props {
  title: string;
  index: number;
}

export function ComparisonCard({ title, index }: Props) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 16 }}>
      <h3>{title}</h3>
      <strong>Índice: {index}</strong>
    </div>
  );
}
