import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { SeizureData, CrimeData } from "../data/mockData";

interface CountryRankingChartProps {
  seizureData: SeizureData[];
  crimeData: CrimeData[];
}

export function CountryRankingChart({ seizureData, crimeData }: CountryRankingChartProps) {
  // Agrupar apreensões por país
  const seizureByCountry = seizureData.reduce((acc, item) => {
    if (!acc[item.Country]) {
      acc[item.Country] = 0;
    }
    acc[item.Country] += item.Kilograms;
    return acc;
  }, {} as Record<string, number>);

  // Agrupar crimes por país
  const crimeByCountry = crimeData.reduce((acc, item) => {
    if (!acc[item.Country]) {
      acc[item.Country] = 0;
    }
    acc[item.Country] += item.Calculated_total;
    return acc;
  }, {} as Record<string, number>);

  // Calcular score de tráfico
  const maxSeizure = Math.max(...Object.values(seizureByCountry));
  const maxCrime = Math.max(...Object.values(crimeByCountry));

  const trafficScores = Object.keys(seizureByCountry).map(country => {
    const seizureScore = seizureByCountry[country] / maxSeizure;
    const crimeScore = (crimeByCountry[country] || 0) / maxCrime;
    return {
      Country: country,
      Traffic_Score: (seizureScore + crimeScore).toFixed(2),
    };
  });

  // Top 15 países
  const topCountries = trafficScores
    .sort((a, b) => parseFloat(b.Traffic_Score) - parseFloat(a.Traffic_Score))
    .slice(0, 15);

  return (
    <Card>
      <CardHeader>
        <CardTitle>🏆 Ranking de Países — Atividade de Tráfico (Proxy)</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={topCountries} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis 
              type="category" 
              dataKey="Country" 
              width={120}
            />
            <Tooltip />
            <Bar dataKey="Traffic_Score" fill="#ef4444" name="Score de Tráfico" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
