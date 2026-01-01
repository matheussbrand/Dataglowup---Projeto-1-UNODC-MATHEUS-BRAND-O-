// Mock data para simular os dados UNODC
export interface PriceData {
  Year: number;
  Country: string;
  Drug: string;
  Drug_Tag: string;
  Price_USD: number;
  Region: string;
  Economic_Status: string;
}

export interface SeizureData {
  Year: number;
  Country: string;
  DrugName: string;
  Drug_Tag: string;
  Kilograms: number;
  Region: string;
  Economic_Status: string;
}

export interface CrimeData {
  Year: number;
  Country: string;
  Calculated_total: number;
  Economic_Status: string;
}

const OECD_COUNTRIES = new Set([
  "United States", "Canada", "Mexico",
  "Germany", "France", "United Kingdom", "Italy", "Spain",
  "Netherlands", "Belgium", "Luxembourg",
  "Switzerland", "Austria", "Sweden", "Norway", "Denmark",
  "Finland", "Ireland", "Portugal", "Greece",
  "Japan", "South Korea", "Australia", "New Zealand",
  "Israel", "Turkey", "Chile", "Colombia",
  "Poland", "Czech Republic", "Slovakia", "Hungary",
  "Estonia", "Latvia", "Lithuania", "Slovenia"
]);

export const classifyCountry = (country: string): string => {
  return OECD_COUNTRIES.has(country) ? "Desenvolvido" : "Em desenvolvimento";
};

// Geração de dados de preços
const countries = [
  "United States", "Canada", "Mexico", "Brazil", "Argentina",
  "United Kingdom", "France", "Germany", "Spain", "Italy",
  "Netherlands", "Portugal", "Poland", "Czech Republic",
  "Colombia", "Peru", "Bolivia", "Chile",
  "Australia", "New Zealand", "Japan", "South Korea",
  "Thailand", "Vietnam", "India", "Pakistan",
  "South Africa", "Nigeria", "Kenya", "Morocco"
];

const regions: Record<string, string> = {
  "United States": "Americas",
  "Canada": "Americas",
  "Mexico": "Americas",
  "Brazil": "Americas",
  "Argentina": "Americas",
  "Colombia": "Americas",
  "Peru": "Americas",
  "Bolivia": "Americas",
  "Chile": "Americas",
  "United Kingdom": "Europe",
  "France": "Europe",
  "Germany": "Europe",
  "Spain": "Europe",
  "Italy": "Europe",
  "Netherlands": "Europe",
  "Portugal": "Europe",
  "Poland": "Europe",
  "Czech Republic": "Europe",
  "Australia": "Oceania",
  "New Zealand": "Oceania",
  "Japan": "Asia",
  "South Korea": "Asia",
  "Thailand": "Asia",
  "Vietnam": "Asia",
  "India": "Asia",
  "Pakistan": "Asia",
  "South Africa": "Africa",
  "Nigeria": "Africa",
  "Kenya": "Africa",
  "Morocco": "Africa"
};

const drugs = [
  { name: "MDMA (ecstasy)", tag: "MDMA", basePrice: 15 },
  { name: "Cocaine", tag: "Cocaine", basePrice: 120 },
  { name: "Heroin", tag: "Heroin", basePrice: 180 },
  { name: "Cannabis", tag: "Cannabis", basePrice: 10 },
  { name: "Amphetamine", tag: "Amphetamine", basePrice: 25 }
];

const years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023];

export const pricesData: PriceData[] = [];
countries.forEach(country => {
  const isDeveloped = classifyCountry(country) === "Desenvolvido";
  drugs.forEach(drug => {
    years.forEach(year => {
      const yearFactor = 1 + (year - 2015) * 0.05; // inflação
      const countryFactor = isDeveloped ? 1.3 : 0.8;
      const randomFactor = 0.8 + Math.random() * 0.4;
      
      pricesData.push({
        Year: year,
        Country: country,
        Drug: drug.name,
        Drug_Tag: drug.tag,
        Price_USD: Math.round(drug.basePrice * yearFactor * countryFactor * randomFactor),
        Region: regions[country] || "Other",
        Economic_Status: classifyCountry(country)
      });
    });
  });
});

// Geração de dados de apreensões
export const seizuresData: SeizureData[] = [];
countries.forEach(country => {
  const isDeveloped = classifyCountry(country) === "Desenvolvido";
  const isProducer = ["Colombia", "Peru", "Bolivia", "Mexico", "Afghanistan"].includes(country);
  
  drugs.forEach(drug => {
    years.forEach(year => {
      const baseFactor = isProducer ? 5000 : isDeveloped ? 1000 : 500;
      const yearTrend = 1 + (year - 2015) * 0.1; // aumento de repressão
      const randomFactor = 0.5 + Math.random() * 1.5;
      
      seizuresData.push({
        Year: year,
        Country: country,
        DrugName: drug.name,
        Drug_Tag: drug.tag,
        Kilograms: Math.round(baseFactor * yearTrend * randomFactor),
        Region: regions[country] || "Other",
        Economic_Status: classifyCountry(country)
      });
    });
  });
});

// Geração de dados de crimes
export const crimesData: CrimeData[] = [];
countries.forEach(country => {
  const isDeveloped = classifyCountry(country) === "Desenvolvido";
  years.forEach(year => {
    const baseCrimes = isDeveloped ? 50000 : 30000;
    const yearFactor = 1 + (year - 2015) * 0.03;
    const randomFactor = 0.7 + Math.random() * 0.6;
    
    crimesData.push({
      Year: year,
      Country: country,
      Calculated_total: Math.round(baseCrimes * yearFactor * randomFactor),
      Economic_Status: classifyCountry(country)
    });
  });
});
