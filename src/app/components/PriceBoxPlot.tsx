import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { PriceData } from "../data/mockData";

interface PriceBoxPlotProps {
  data: PriceData[];
}

export function PriceBoxPlot({ data }: PriceBoxPlotProps) {
  // Agrupar por droga e calcular estatísticas
  const drugStats = data.reduce((acc, item) => {
    if (!acc[item.Drug_Tag]) {
      acc[item.Drug_Tag] = [];
    }
    acc[item.Drug_Tag].push(item.Price_USD);
    return acc;
  }, {} as Record<string, number[]>);

  const chartData = Object.entries(drugStats).map(([drug, prices]) => {
    prices.sort((a, b) => a - b);
    const min = prices[0];
    const max = prices[prices.length - 1];
    const median = prices[Math.floor(prices.length / 2)];
    const q1 = prices[Math.floor(prices.length * 0.25)];
    const q3 = prices[Math.floor(prices.length * 0.75)];
    const mean = prices.reduce((sum, p) => sum + p, 0) / prices.length;

    return {
      drug,
      min,
      q1,
      median,
      mean: Math.round(mean),
      q3,
      max,
    };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>📦 Distribuição de Preços por Droga</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="drug" />
            <YAxis label={{ value: 'Preço (USD)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Bar dataKey="min" fill="#93c5fd" name="Mínimo" />
            <Bar dataKey="mean" fill="#3b82f6" name="Média" />
            <Bar dataKey="max" fill="#1e40af" name="Máximo" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
