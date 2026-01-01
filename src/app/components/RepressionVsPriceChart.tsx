import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { PriceData, SeizureData } from "../data/mockData";

interface RepressionVsPriceChartProps {
  priceData: PriceData[];
  seizureData: SeizureData[];
}

export function RepressionVsPriceChart({ priceData, seizureData }: RepressionVsPriceChartProps) {
  // Agrupar preços por ano e status econômico
  const priceGrouped = priceData.reduce((acc, item) => {
    const key = `${item.Year}-${item.Economic_Status}`;
    if (!acc[key]) {
      acc[key] = { Year: item.Year, Economic_Status: item.Economic_Status, prices: [] };
    }
    acc[key].prices.push(item.Price_USD);
    return acc;
  }, {} as Record<string, { Year: number; Economic_Status: string; prices: number[] }>);

  const priceAvg = Object.values(priceGrouped).map((group) => ({
    Year: group.Year,
    Economic_Status: group.Economic_Status,
    Price_USD: Math.round(group.prices.reduce((sum, p) => sum + p, 0) / group.prices.length),
  }));

  // Agrupar apreensões por ano e status econômico
  const seizureGrouped = seizureData.reduce((acc, item) => {
    const key = `${item.Year}-${item.Economic_Status}`;
    if (!acc[key]) {
      acc[key] = { Year: item.Year, Economic_Status: item.Economic_Status, kilograms: 0 };
    }
    acc[key].kilograms += item.Kilograms;
    return acc;
  }, {} as Record<string, { Year: number; Economic_Status: string; kilograms: number }>);

  const seizureSum = Object.values(seizureGrouped);

  // Combinar dados
  const chartData = priceAvg.map(price => {
    const seizure = seizureSum.find(
      s => s.Year === price.Year && s.Economic_Status === price.Economic_Status
    );
    return {
      Kilograms: seizure?.kilograms || 0,
      Price_USD: price.Price_USD,
      Economic_Status: price.Economic_Status,
      Year: price.Year,
    };
  }).filter(d => d.Kilograms > 0);

  // Separar por status econômico
  const desenvolvido = chartData.filter(d => d.Economic_Status === "Desenvolvido");
  const emDesenvolvimento = chartData.filter(d => d.Economic_Status === "Em desenvolvimento");

  return (
    <Card>
      <CardHeader>
        <CardTitle>⚖️ Repressão vs Preço</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              type="number" 
              dataKey="Kilograms" 
              name="Apreensões (kg)" 
              label={{ value: 'Apreensões (kg)', position: 'insideBottom', offset: -5 }}
            />
            <YAxis 
              type="number" 
              dataKey="Price_USD" 
              name="Preço (USD)" 
              label={{ value: 'Preço (USD)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
            <Legend />
            <Scatter 
              name="Desenvolvido" 
              data={desenvolvido} 
              fill="#3b82f6" 
            />
            <Scatter 
              name="Em desenvolvimento" 
              data={emDesenvolvimento} 
              fill="#f59e0b" 
            />
          </ScatterChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
