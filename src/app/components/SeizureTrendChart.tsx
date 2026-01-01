import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { SeizureData } from "../data/mockData";

interface SeizureTrendChartProps {
  data: SeizureData[];
}

export function SeizureTrendChart({ data }: SeizureTrendChartProps) {
  // Agrupar por ano e status econômico
  const grouped = data.reduce((acc, item) => {
    const key = `${item.Year}-${item.Economic_Status}`;
    if (!acc[key]) {
      acc[key] = { Year: item.Year, Economic_Status: item.Economic_Status, kilograms: 0 };
    }
    acc[key].kilograms += item.Kilograms;
    return acc;
  }, {} as Record<string, { Year: number; Economic_Status: string; kilograms: number }>);

  const chartData = Object.values(grouped);

  // Reorganizar para o formato do gráfico
  const years = [...new Set(chartData.map(d => d.Year))].sort();
  const finalData = years.map(year => {
    const desenvolvido = chartData.find(d => d.Year === year && d.Economic_Status === "Desenvolvido");
    const emDesenvolvimento = chartData.find(d => d.Year === year && d.Economic_Status === "Em desenvolvimento");
    
    return {
      Year: year,
      Desenvolvido: desenvolvido?.kilograms || 0,
      "Em desenvolvimento": emDesenvolvimento?.kilograms || 0,
    };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>📦 Evolução das Apreensões</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={finalData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="Year" />
            <YAxis label={{ value: 'Apreensões (kg)', angle: -90, position: 'insideLeft' }} />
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
