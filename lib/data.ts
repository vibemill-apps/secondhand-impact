export interface ImpactData {
  items: Item[];
  totalCO2: number;
  totalWater: number;
  totalSaved: number;
  goalPercent: number;
  month: string;
}

export interface Item {
  id: number;
  category: string;
  description: string;
  estimatedNewPrice: number;
  co2Avoided: number;
  waterSaved: number;
  date: string;
}

export const impactData: ImpactData = {
  month: "March 2025",
  goalPercent: 80,
  totalSaved: 1240,
  totalCO2: 312,
  totalWater: 18500,
  items: [
    { id: 1, category: "clothing", description: "Denim jacket", estimatedNewPrice: 120, co2Avoided: 28, waterSaved: 2800, date: "2025-03-02" },
    { id: 2, category: "electronics", description: "iPhone 13", estimatedNewPrice: 700, co2Avoided: 85, waterSaved: 4200, date: "2025-03-05" },
    { id: 3, category: "furniture", description: "Wooden desk", estimatedNewPrice: 350, co2Avoided: 62, waterSaved: 5100, date: "2025-03-10" },
    { id: 4, category: "clothing", description: "Wool sweater", estimatedNewPrice: 80, co2Avoided: 19, waterSaved: 1900, date: "2025-03-14" },
    { id: 5, category: "electronics", description: "Sony headphones", estimatedNewPrice: 150, co2Avoided: 22, waterSaved: 1800, date: "2025-03-18" },
    { id: 6, category: "furniture", description: "Dining chairs (set of 4)", estimatedNewPrice: 420, co2Avoided: 74, waterSaved: 6200, date: "2025-03-22" },
    { id: 7, category: "clothing", description: "Leather boots", estimatedNewPrice: 200, co2Avoided: 45, waterSaved: 3500, date: "2025-03-27" },
  ]
};

export const impactFactors: Record<string, { co2PerDollar: number; waterPerDollar: number }> = {
  clothing: { co2PerDollar: 0.23, waterPerDollar: 23 },
  electronics: { co2PerDollar: 0.12, waterPerDollar: 6 },
  furniture: { co2PerDollar: 0.18, waterPerDollar: 15 },
};

export const methodologyNote = "Estimates based on lifecycle analysis from multiple industry sources. CO₂ in kg, water in liters. Avoided impact = (new production impact) - (secondhand impact, assumed 10% of new).";
