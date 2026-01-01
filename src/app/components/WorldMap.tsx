import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { SeizureData, CrimeData } from "../data/mockData";

interface WorldMapProps {
  seizureData: SeizureData[];
  crimeData: CrimeData[];
}

export function WorldMap({ seizureData, crimeData }: WorldMapProps) {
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
    const totalScore = seizureScore + crimeScore;
    
    return {
      country,
      score: totalScore,
      intensity: totalScore > 1.5 ? "Alto" : totalScore > 1.0 ? "Médio" : "Baixo"
    };
  }).sort((a, b) => b.score - a.score);

  return (
    <Card>
      <CardHeader>
        <CardTitle>🌍 Mapa Mundial — Intensidade do Tráfico (Proxy)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-yellow-100 via-orange-200 to-red-400 h-8 rounded flex items-center justify-between px-4 text-sm">
            <span>Baixo</span>
            <span>Médio</span>
            <span>Alto</span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 max-h-[400px] overflow-y-auto">
            {trafficScores.map(({ country, score, intensity }) => (
              <div 
                key={country}
                className={`p-3 rounded border ${
                  intensity === "Alto" 
                    ? "bg-red-100 border-red-300" 
                    : intensity === "Médio"
                    ? "bg-orange-100 border-orange-300"
                    : "bg-yellow-100 border-yellow-300"
                }`}
              >
                <div className="font-semibold text-sm">{country}</div>
                <div className="text-xs text-muted-foreground">
                  Score: {score.toFixed(2)} | {intensity}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
