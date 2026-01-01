import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { ScrollArea } from "./ui/scroll-area";

interface SidebarProps {
  drugs: string[];
  selectedDrugs: string[];
  onDrugsChange: (drugs: string[]) => void;
  economicStatuses: string[];
  selectedEconomicStatuses: string[];
  onEconomicStatusChange: (statuses: string[]) => void;
  countries: string[];
  selectedCountries: string[];
  onCountriesChange: (countries: string[]) => void;
}

export function Sidebar({
  drugs,
  selectedDrugs,
  onDrugsChange,
  economicStatuses,
  selectedEconomicStatuses,
  onEconomicStatusChange,
  countries,
  selectedCountries,
  onCountriesChange,
}: SidebarProps) {
  const toggleDrug = (drug: string) => {
    if (selectedDrugs.includes(drug)) {
      onDrugsChange(selectedDrugs.filter(d => d !== drug));
    } else {
      onDrugsChange([...selectedDrugs, drug]);
    }
  };

  const toggleEconomicStatus = (status: string) => {
    if (selectedEconomicStatuses.includes(status)) {
      onEconomicStatusChange(selectedEconomicStatuses.filter(s => s !== status));
    } else {
      onEconomicStatusChange([...selectedEconomicStatuses, status]);
    }
  };

  const toggleCountry = (country: string) => {
    if (selectedCountries.includes(country)) {
      onCountriesChange(selectedCountries.filter(c => c !== country));
    } else {
      onCountriesChange([...selectedCountries, country]);
    }
  };

  const selectAllCountries = () => {
    onCountriesChange(countries);
  };

  const clearAllCountries = () => {
    onCountriesChange([]);
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>🎛️ Filtros</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Drogas */}
          <div className="space-y-3">
            <Label className="font-semibold">Droga</Label>
            <div className="space-y-2">
              {drugs.map((drug) => (
                <div key={drug} className="flex items-center space-x-2">
                  <Checkbox
                    id={`drug-${drug}`}
                    checked={selectedDrugs.includes(drug)}
                    onCheckedChange={() => toggleDrug(drug)}
                  />
                  <label
                    htmlFor={`drug-${drug}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {drug}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Status Econômico */}
          <div className="space-y-3">
            <Label className="font-semibold">Status Econômico</Label>
            <div className="space-y-2">
              {economicStatuses.map((status) => (
                <div key={status} className="flex items-center space-x-2">
                  <Checkbox
                    id={`status-${status}`}
                    checked={selectedEconomicStatuses.includes(status)}
                    onCheckedChange={() => toggleEconomicStatus(status)}
                  />
                  <label
                    htmlFor={`status-${status}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {status}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Países */}
          <div className="space-y-3">
            <Label className="font-semibold">País</Label>
            <div className="flex gap-2 mb-2">
              <button
                onClick={selectAllCountries}
                className="text-xs px-2 py-1 bg-primary text-primary-foreground rounded hover:bg-primary/90"
              >
                Todos
              </button>
              <button
                onClick={clearAllCountries}
                className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded hover:bg-secondary/80"
              >
                Limpar
              </button>
            </div>
            <ScrollArea className="h-[200px] rounded-md border p-2">
              <div className="space-y-2">
                {countries.map((country) => (
                  <div key={country} className="flex items-center space-x-2">
                    <Checkbox
                      id={`country-${country}`}
                      checked={selectedCountries.includes(country)}
                      onCheckedChange={() => toggleCountry(country)}
                    />
                    <label
                      htmlFor={`country-${country}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {country}
                    </label>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
