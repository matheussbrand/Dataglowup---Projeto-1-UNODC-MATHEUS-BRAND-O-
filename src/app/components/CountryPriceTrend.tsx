import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { PriceData } from "../data/mockData";

interface CountryPriceTrendProps {
  data: PriceData[];
}

const COLORS = [
  "#3b82f6", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6",
  "#ec4899", "#06b6d4", "#84cc16", "#f97316", "#6366f1"
];

export function CountryPriceTrend({ data }: CountryPriceTrendProps) {
  // Agrupar por ano e país
  const grouped = data.reduce((acc, item) => {
    const key = `${item.Year}-${item.Country}`;
    if (!acc[key]) {
      acc[key] = { Year: item.Year, Country: item.Country, prices: [] };
    }
    acc[key].prices.push(item.Price_USD);
    return acc;
  }, {} as Record<string, { Year: number; Country: string; prices: number[] }>);

  const avgPrices = Object.values(grouped).map((group) => ({
    Year: group.Year,
    Country: group.Country,
    Price_USD: Math.round(group.prices.reduce((sum, p) => sum + p, 0) / group.prices.length),
  }));

  // Reorganizar para o formato do gráfico
  const years = [...new Set(avgPrices.map(d => d.Year))].sort();
  const countries = [...new Set(avgPrices.map(d => d.Country))];

  const finalData = years.map(year => {
    const yearData: any = { Year: year };
    countries.forEach(country => {
      const found = avgPrices.find(d => d.Year === year && d.Country === country);
      if (found) {
        yearData[country] = found.Price_USD;
      }
    });
    return yearData;
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>📈 Tendência de Preços ao Longo do Tempo</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={finalData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="Year" />
            <YAxis label={{ value: 'Preço (USD)', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Legend 
              wrapperStyle={{ maxHeight: 100, overflowY: 'auto' }}
            />
            {countries.map((country, index) => (
              <Line
                key={country}
                type="monotone"
                dataKey={country}
                stroke={COLORS[index % COLORS.length]}
                strokeWidth={2}
                dot={{ r: 3 }}
                connectNulls
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
