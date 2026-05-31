import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useCountries } from "../hooks/useCountries";
import { CountryCard } from "../components/CountryCard";
import { LoadingState } from "../components/LoadingState";
import { ErrorState } from "../components/ErrorState";
import { EmptyState } from "../components/EmptyState";
import { PageHero } from "../components/PageHero";
import { CountryFilters } from "../components/CountryFilters";



export function CountriesPage() {
	const [searchParams, setSearchParams] = useSearchParams();

	const searchQuery = searchParams.get("search") ?? "";
	const selectedRegion = searchParams.get("region") ?? "All";

	function updateSearchParams(key: string, value: string) {
	const nextParams = new URLSearchParams(searchParams);

	if (!value || value === "All") {
		nextParams.delete(key);
	} else {
		nextParams.set(key, value);
	}

	setSearchParams(nextParams);
	}

  const {
    data: countries = [],
    isLoading,
    isError,
    error
  } = useCountries();

  const regions = useMemo(() => {
    const uniqueRegions = countries
      .map((country) => country.region)
      .filter(Boolean);

    return ["All", ...Array.from(new Set(uniqueRegions)).sort()];
  }, [countries]);

  const filteredCountries = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    return countries.filter((country) => {
      const matchesSearch = country.name.common
        .toLowerCase()
        .includes(normalizedSearch);

      const matchesRegion =
        selectedRegion === "All" ||
        country.region === selectedRegion;

      return matchesSearch && matchesRegion;
    });
  }, [countries, searchQuery, selectedRegion]);

  if (isLoading) {
    return <LoadingState message="Loading countries..." />;
  }

  if (isError) {
    return (
      <ErrorState
        title="Could not load countries"
        message={error.message}
      />
    );
  }

  return (
    <section>
      <PageHero
        kicker="Countries explorer"
        title="Explore countries"
        summary={`Showing ${filteredCountries.length} of ${countries.length} countries`}
      />

      <CountryFilters
		showSearch
		searchQuery={searchQuery}
		onSearchChange={(value) => updateSearchParams("search", value)}
		selectedRegion={selectedRegion}
		onRegionChange={(value) => updateSearchParams("region", value)}
		regions={regions}
		/>

      {filteredCountries.length === 0 ? (
        <EmptyState
          title="No countries found"
          message="Try changing the search term or region filter."
        />
      ) : (
        <div className="country-grid">
          {filteredCountries.map((country) => (
            <CountryCard
              key={country.cca3}
              country={country}
            />
          ))}
        </div>
      )}
    </section>
  );
}