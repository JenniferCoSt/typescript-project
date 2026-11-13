import type { Country } from "./types.ts";

export async function fetchCountries(): Promise<Country[]> {
  const response = await fetch("/countries.json");

  if (!response.ok) throw new Error("Failed to fetch countries");

  return response.json();
}
