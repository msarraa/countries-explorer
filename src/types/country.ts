export type CountryName = {
	common: string;
	official: string;
};
export type CountryListItem = {
  cca3: string;
  region: string;
  population: number;

  name: CountryName;

  flags: {
    svg: string;
    png: string;
    alt?: string;
  };
};

export type CountryDetails = CountryListItem & {
  subregion?: string;
  capital?: string[];

  languages?: Record<string, string>;

  currencies?: Record<
    string,
    {
      name: string;
      symbol?: string;
    }
  >;

  area?: number;

  maps?: {
    googleMaps: string;
    openStreetMaps: string;
  };
};