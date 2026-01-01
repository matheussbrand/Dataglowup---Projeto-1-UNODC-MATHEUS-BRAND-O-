import { useState, useMemo } from "react";
import { pricesData, seizuresData, crimesData } from "./data/mockData";
import { Sidebar } from "./components/Sidebar";
import { KPICard } from "./components/KPICard";
import { PriceBoxPlot } from "./components/PriceBoxPlot";
import { PriceTrendChart } from "./components/PriceTrendChart";
import { RepressionVsPriceChart } from "./components/RepressionVsPriceChart";
import { SeizureTrendChart } from "./components/SeizureTrendChart";
import { CountryRankingChart } from "./components/CountryRankingChart";
import { WorldMap } from "./components/WorldMap";
import { TaxRevenueSimulation } from "./components/TaxRevenueSimulation";
import { CountryPriceTrend } from "./components/CountryPriceTrend";
import { Card, CardContent } from "./components/ui/card";
import { DollarSign, MapPin, Calendar, TrendingUp } from "lucide-react";

export default function App() {
  // Obter listas únicas
  const allDrugs = useMemo(
    () => [...new Set(pricesData.map(d => d.Drug_Tag))].sort(),
    []
  );
  
  const allCountries = useMemo(
    () => [...new Set(pricesData.map(d => d.Country))].sort(),
    []
  );

  const economicStatuses = ["Desenvolvido", "Em desenvolvimento"];

  // Estados de filtros
  const [selectedDrugs, setSelectedDrugs] = useState<string[]>(allDrugs);
  const [selectedEconomicStatuses, setSelectedEconomicStatuses] = useState<string[]>(economicStatuses);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);

  // Dados filtrados
  const filteredPrices = useMemo(() => {
    let filtered = pricesData.filter(
      item => 
        selectedDrugs.includes(item.Drug_Tag) &&
        selectedEconomicStatuses.includes(item.Economic_Status)
    );

    if (selectedCountries.length > 0) {
      filtered = filtered.filter(item => selectedCountries.includes(item.Country));
    }

    return filtered;
  }, [selectedDrugs, selectedEconomicStatuses, selectedCountries]);

  const filteredSeizures = useMemo(() => {
    let filtered = seizuresData.filter(
      item => 
        selectedDrugs.includes(item.Drug_Tag) &&
        selectedEconomicStatuses.includes(item.Economic_Status)
    );

    if (selectedCountries.length > 0) {
      filtered = filtered.filter(item => selectedCountries.includes(item.Country));
    }

    return filtered;
  }, [selectedDrugs, selectedEconomicStatuses, selectedCountries]);

  // KPIs
  const avgPrice = useMemo(() => {
    if (filteredPrices.length === 0) return 0;
    const sum = filteredPrices.reduce((acc, item) => acc + item.Price_USD, 0);
    return (sum / filteredPrices.length).toFixed(2);
  }, [filteredPrices]);

  const uniqueCountries = useMemo(
    () => new Set(filteredPrices.map(d => d.Country)).size,
    [filteredPrices]
  );

  const uniqueYears = useMemo(
    () => new Set(filteredPrices.map(d => d.Year)).size,
    [filteredPrices]
  );

  const uniqueStatuses = useMemo(
    () => new Set(filteredPrices.map(d => d.Economic_Status)).size,
    [filteredPrices]
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold">💊 Drug Policy, Prices & Legalization</h1>
          <p className="text-muted-foreground mt-2">
            Fonte: UNODC | Projeto de Portfólio em Ciência de Dados
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <Sidebar
              drugs={allDrugs}
              selectedDrugs={selectedDrugs}
              onDrugsChange={setSelectedDrugs}
              economicStatuses={economicStatuses}
              selectedEconomicStatuses={selectedEconomicStatuses}
              onEconomicStatusChange={setSelectedEconomicStatuses}
              countries={allCountries}
              selectedCountries={selectedCountries}
              onCountriesChange={setSelectedCountries}
            />
          </aside>

          {/* Main Dashboard */}
          <main className="lg:col-span-3 space-y-6">
            {/* KPIs */}
            <section>
              <h2 className="text-2xl font-semibold mb-4">📊 KPIs Econômicos</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <KPICard
                  title="Preço Médio (USD)"
                  value={`$${avgPrice}`}
                  icon={<DollarSign className="h-4 w-4" />}
                />
                <KPICard
                  title="Países"
                  value={uniqueCountries}
                  icon={<MapPin className="h-4 w-4" />}
                />
                <KPICard
                  title="Anos"
                  value={uniqueYears}
                  icon={<Calendar className="h-4 w-4" />}
                />
                <KPICard
                  title="Status Econômicos"
                  value={uniqueStatuses}
                  icon={<TrendingUp className="h-4 w-4" />}
                />
              </div>
            </section>

            {/* Charts Section */}
            <PriceBoxPlot data={filteredPrices} />
            
            <PriceTrendChart data={filteredPrices} />
            
            <RepressionVsPriceChart 
              priceData={filteredPrices} 
              seizureData={filteredSeizures} 
            />
            
            <SeizureTrendChart data={filteredSeizures} />
            
            <CountryRankingChart 
              seizureData={filteredSeizures} 
              crimeData={crimesData} 
            />
            
            <WorldMap 
              seizureData={filteredSeizures} 
              crimeData={crimesData} 
            />
            
            <TaxRevenueSimulation data={filteredPrices} />
            
            <CountryPriceTrend data={filteredPrices} />

            {/* Conclusão */}
            <Card>
              <CardContent className="pt-6">
                <h2 className="text-2xl font-semibold mb-4">📌 Conclusão — Vale a pena legalizar?</h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Repressão isolada <strong>não reduz preços de forma consistente</strong></li>
                  <li>• Países desenvolvidos e em desenvolvimento apresentam <strong>padrões semelhantes</strong></li>
                  <li>• O mercado ilegal captura integralmente a renda</li>
                  <li>• A legalização redireciona valor para o Estado</li>
                  <li>• Evidências sugerem que <strong>regular é mais eficiente do que proibir</strong></li>
                </ul>
                <p className="text-sm text-muted-foreground mt-4">
                  Projeto de Portfólio | Data Science | UNODC
                </p>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    </div>
  );
}
