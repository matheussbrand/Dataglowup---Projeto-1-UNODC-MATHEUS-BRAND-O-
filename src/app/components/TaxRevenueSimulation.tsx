import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Slider } from "./ui/slider";
import { Label } from "./ui/label";
import { PriceData } from "../data/mockData";

interface TaxRevenueSimulationProps {
  data: PriceData[];
}

export function TaxRevenueSimulation({ data }: TaxRevenueSimulationProps) {
  const [taxRate, setTaxRate] = useState(20);
  const [priceReduction, setPriceReduction] = useState(30);
  const [topN, setTopN] = useState(15);

  // Agrupar por país
  const countryData = data.reduce((acc, item) => {
    if (!acc[item.Country]) {
      acc[item.Country] = { prices: [], transactions: 0 };
    }
    acc[item.Country].prices.push(item.Price_USD);
    acc[item.Country].transactions += 1;
    return acc;
  }, {} as Record<string, { prices: number[]; transactions: number }>);

  // Calcular receita tributária
  const revenueData = Object.entries(countryData).map(([country, info]) => {
    const avgPrice = info.prices.reduce((sum, p) => sum + p, 0) / info.prices.length;
    const estimatedVolume = info.transactions * 800; // proxy realista
    const legalPrice = avgPrice * (1 - priceReduction / 100);
    const taxRevenue = legalPrice * (taxRate / 100) * estimatedVolume;

    return {
      Country: country,
      Tax_Revenue: Math.round(taxRevenue),
    };
  });

  // Top N países
  const topCountries = revenueData
    .sort((a, b) => b.Tax_Revenue - a.Tax_Revenue)
    .slice(0, topN);

  const totalRevenue = topCountries.reduce((sum, c) => sum + c.Tax_Revenue, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>💰 Simulação de Receita Tributária por País</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Controles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <Label>Imposto (%): {taxRate}</Label>
            <Slider
              value={[taxRate]}
              onValueChange={(value) => setTaxRate(value[0])}
              min={5}
              max={50}
              step={1}
            />
          </div>
          <div className="space-y-2">
            <Label>Redução de Preço (%): {priceReduction}</Label>
            <Slider
              value={[priceReduction]}
              onValueChange={(value) => setPriceReduction(value[0])}
              min={0}
              max={60}
              step={5}
            />
          </div>
          <div className="space-y-2">
            <Label>Top países: {topN}</Label>
            <Slider
              value={[topN]}
              onValueChange={(value) => setTopN(value[0])}
              min={5}
              max={30}
              step={1}
            />
          </div>
        </div>

        {/* Receita Total */}
        <div className="bg-primary/10 p-4 rounded-lg">
          <div className="text-sm text-muted-foreground">💵 Receita Total (Top Países)</div>
          <div className="text-3xl font-bold">${totalRevenue.toLocaleString()}</div>
        </div>

        {/* Gráfico */}
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={topCountries} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis 
              type="category" 
              dataKey="Country" 
              width={120}
            />
            <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
            <Bar dataKey="Tax_Revenue" fill="#10b981" name="Receita Estimada (USD)" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
