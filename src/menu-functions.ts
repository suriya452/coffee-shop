import type { Coffee, CoffeeType } from "./coffee.ts";

export function listByPriceRange(
  menu: readonly Coffee[],
  min: number,
  max: number
): Coffee[] {
  return menu
    .filter((item) => item.price >= min && item.price <= max)
    .sort((a, b) => a.price - b.price);
}

export function countByType(
  menu: readonly Coffee[]
): Record<CoffeeType, number> {
  const counts: Record<CoffeeType, number> = { hot: 0, iced: 0, frappe: 0 };

  for (const item of menu) {
    counts[item.type] += 1;
  }

  return counts;
}

export function getAvailableCoffees(menu: readonly Coffee[]): Coffee[] {
  return menu.filter((item) => item.available);
}

export function filterByType(
  menu: readonly Coffee[],
  type: CoffeeType
): Coffee[] {
  return menu.filter((item) => item.type === type);
}

export function findCoffeeById(
  menu: readonly Coffee[],
  id: number
): Coffee | undefined {
  return menu.find((item) => item.id === id);
}

export function sortByPrice(
  menu: readonly Coffee[],
  order: "asc" | "desc"
): Coffee[] {
  const direction = order === "asc" ? 1 : -1;
  return [...menu].sort((a, b) => direction * (a.price - b.price));
}

export function calculateAveragePrice(menu: readonly Coffee[]): number {
  if (menu.length === 0) {
    return 0;
  }

  return menu.reduce((total, item) => total + item.price, 0) / menu.length;
}

export function filterByPriceRange(
  menu: readonly Coffee[],
  min: number,
  max: number
): Coffee[] {
  return listByPriceRange(menu, min, max);
}