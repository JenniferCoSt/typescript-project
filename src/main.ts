import { fetchCountries } from "./api";
import type { Country } from "./types";
import { handleCards } from "./cards";
import "./style.css"

try {
  const data: Country[] = await fetchCountries();
  handleCards(data);
} catch (err) {
  if (err instanceof Error) {
    console.log(err.message);
  }
}
