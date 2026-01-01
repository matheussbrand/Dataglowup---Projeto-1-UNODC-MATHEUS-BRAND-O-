import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { PriceData } from "../data/mockData";

interface PriceTrendChartProps {
  data: PriceData[];
}

export function PriceTrendChart({ data }: PriceTrendChartProps) {
  // Agrupar por ano e status econômico
  const grouped = data.reduce((acc, item) => {
    const key = `${item.Year}-${item.Economic_Status}`;
    if (!acc[key]) {
      acc[key] = { Year: item.Year, Economic_Status: item.Economic_Status, prices: [] };
    }
    acc[key].prices.push(item.Price_USD);
    return acc;
  }, {} as Record<string, { Year: number; Economic_Status: string; prices: number[] }>);

  const chartData = Object.values(grouped).map((group) => ({
    Year: group.Year,
    Economic_Status: group.Economic_Status,
    Price_USD: Math.round(group.prices.reduce((sum, p) => sum + p, 0) / group.prices.length),
  }));

  // Reorganizar para o formato do gráfico
  const years = [...new Set(chartData.map(d => d.Year))].sort();
  const finalData = years.map(year => {
    const desenvolvido = chartData.find(d => d.Year === year && d.Economic_Status === "Desenvolvido");
    const emDesenvolvimento = chartData.find(d => d.Year === year && d.Economic_Status === "Em desenvolvimento");
    
    return {
      Year: year,
      Desenvolvido: desenvolvido?.Price_USD || 0,
      "Em desenvolvimento": emDesenvolvimento?.Price_USD || 0,
    };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>📈 Evolução de Preços</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={finalData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="Year" />
            <YAxis label={{ value: 'Preço Médio (USD)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="Desenvolvido" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="Em desenvolvimento" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
