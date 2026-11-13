import type { Country } from "./types";

function makeCard(country: Country) {
  const elArticle = document.createElement("article");
  const elCountryName = document.createElement("h2");
  const elFlagImg = document.createElement("img");
  const elCity = document.createElement("p");
  const elRegion = document.createElement("p");
  const elPopulation = document.createElement("p");

  elCountryName.textContent = country.names.common;
  elFlagImg.src = country.flag.url_svg;
  elFlagImg.alt = "Flag of " + country.names.common;
  elCity.textContent =
    "Capital: " +
    (country.capitals.map((capital) => capital.name).join(", ") || "-");
  elRegion.textContent = "Region: " + country.region;
  elPopulation.textContent =
    "Population: " + country.population.toLocaleString();

  elArticle.appendChild(elCountryName);
  if (country.flag.url_svg) elArticle.appendChild(elFlagImg);

  elArticle.appendChild(elCity);
  elArticle.appendChild(elRegion);
  elArticle.appendChild(elPopulation);

  return elArticle;
}

export function handleCards(countries: Country[]) {
  const secCards = document.querySelector(".cards-section");
  if (!secCards) return;

  countries.forEach((country) => {
    secCards.appendChild(makeCard(country));
  });
}
