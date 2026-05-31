import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { CountryCard } from "../components/CountryCard";
import { useCountries } from "../hooks/useCountries";
import { useVisitedCountries } from "../hooks/useVisitedCountries";
import { LoadingState } from "../components/LoadingState";
import { ErrorState } from "../components/ErrorState";
import { EmptyState } from "../components/EmptyState";
import { PageHero } from "../components/PageHero";
import { CountryFilters } from "../components/CountryFilters";

type SortOption = "name" | "population";

export function VisitedCountriesPage() {
	const [searchParams, setSearchParams] = useSearchParams();

	const selectedRegion = searchParams.get("region") ?? "All";
	const sortBy = (searchParams.get("sort") ?? "name") as SortOption;

	function updateSearchParams(key: string, value: string) {
	const nextParams = new URLSearchParams(searchParams);

	if (!value || value === "All" || value === "name") {
		nextParams.delete(key);
	} else {
		nextParams.set(key, value);
	}

	setSearchParams(nextParams);
	}

  const { data: countries = [], isLoading, isError, error } = useCountries();
  const { visitedCodes } = useVisitedCountries();

  const allVisitedCountries = useMemo(() => {
    return countries.filter((country) =>
      visitedCodes.includes(country.cca3)
    );
  }, [countries, visitedCodes]);

  const regions = useMemo(() => {
    const uniqueRegions = allVisitedCountries
      .map((country) => country.region)
      .filter(Boolean);

    return ["All", ...Array.from(new Set(uniqueRegions)).sort()];
  }, [allVisitedCountries]);

  const visitedCountries = useMemo(() => {
    return allVisitedCountries
      .filter((country) => {
        return selectedRegion === "All" || country.region === selectedRegion;
      })
      .sort((a, b) => {
        if (sortBy === "population") {
          return b.population - a.population;
        }

        return a.name.common.localeCompare(b.name.common);
      });
  }, [allVisitedCountries, selectedRegion, sortBy]);

  if (isLoading) {
    return <LoadingState message="Loading visited countries..." />;
  }

  if (isError) {
    return (
      <ErrorState
        title="Could not load visited countries"
        message={error.message}
      />
    );
  }

  return (
    <section>
      <PageHero
        kicker="Your visited countries history"
        title="Visited countries"
        summary={`${visitedCountries.length} of ${allVisitedCountries.length} visited countries`}
      />

      <CountryFilters
		showSort
		selectedRegion={selectedRegion}
		onRegionChange={(value) => updateSearchParams("region", value)}
		regions={regions}
		sortBy={sortBy}
		onSortChange={(value) => updateSearchParams("sort", value)}
		/>
      {visitedCodes.length === 0 ? (
        <EmptyState
          title="No visited countries yet"
          message="Go back to Explore and open a country to mark it as visited."
        />
      ) : visitedCountries.length === 0 ? (
        <EmptyState
          title="No countries match this filter"
          message="Try another region."
        />
      ) : (
        <div className="country-grid">
          {visitedCountries.map((country) => (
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