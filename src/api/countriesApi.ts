import {
   type CountryDetails,
  type CountryListItem
} from "../types/country";

import {
  LIST_FIELDS,
  DETAILS_FIELDS
} from "./countryFields";

const BASE_URL = "https://restcountries.com/v3.1";

async function request<T>(
  endpoint: string
): Promise<T> {
  const response = await fetch(
    `${BASE_URL}${endpoint}`
  );

  if (!response.ok) {
    throw new Error(
      `API error: ${response.status}`
    );
  }

  return response.json();
}

export async function getCountries(): Promise<
  CountryListItem[]
> {
  return request<CountryListItem[]>(
    `/all?fields=${LIST_FIELDS}`
  );
}

export async function getCountryByCode(
  code: string
): Promise<CountryDetails> {
  const data = await request<
    CountryDetails | CountryDetails[]
  >(
    `/alpha/${code}?fields=${DETAILS_FIELDS}`
  );

  return Array.isArray(data)
    ? data[0]
    : data;
}

export async function getCountriesByRegion(
  region: string
): Promise<CountryListItem[]> {
  return request<CountryListItem[]>(
    `/region/${region}?fields=${LIST_FIELDS}`
  );
}