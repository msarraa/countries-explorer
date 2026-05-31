import { Link, useParams } from "react-router-dom";
import { useCountryDetails } from "../hooks/useCountryDetails";
import { useVisitedCountries } from "../hooks/useVisitedCountries";
import { LoadingState } from "../components/LoadingState";
import { ErrorState } from "../components/ErrorState";
import { EmptyState } from "../components/EmptyState";

export function CountryDetailsPage() {
  const { code } = useParams();
    const {
    data: country,
    isLoading,
    isError,
    error
  } = useCountryDetails(code);

	const { isVisited, toggleVisited } = useVisitedCountries();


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

	<EmptyState
		title="No countries found"
		message="Try changing the search term or region filter."
	/>

  if (!country) {
    return (
      <div>
        <h1>Country not found</h1>
        <Link to="/">Back to countries</Link>
      </div>
    );
  }

  return (
    <section className="details-page">
      <Link to="/" className="back-link">
        ← Back to countries
      </Link>

      <div className="details-layout">
        <img
          src={country.flags.svg}
          alt={country.flags.alt ?? `Flag of ${country.name.common}`}
          className="details-flag"
        />

        <div className="details-content">
          <p className="eyebrow">{country.region}</p>

          <h1>{country.name.common}</h1>


          <p className="details-official-name">
            {country.name.official}
          </p>

          <dl className="details-list">
            <div>
              <dt>Capital</dt>
              <dd>{country.capital?.join(", ") ?? "Unknown"}</dd>
            </div>

            <div>
              <dt>Population</dt>
              <dd>{country.population.toLocaleString()}</dd>
            </div>

            <div>
              <dt>Region</dt>
              <dd>{country.region}</dd>
            </div>

            <div>
              <dt>Subregion</dt>
              <dd>{country.subregion ?? "Unknown"}</dd>
            </div>

            <div>
              <dt>Languages</dt>
              <dd>
                {country.languages
                  ? Object.values(country.languages).join(", ")
                  : "Unknown"}
              </dd>
            </div>

            <div>
              <dt>Currencies</dt>
              <dd>
                {country.currencies
                  ? Object.values(country.currencies)
                      .map((currency) => currency.name)
                      .join(", ")
                  : "Unknown"}
              </dd>
            </div>

            <div>
              <dt>Area</dt>
              <dd>
                {country.area
                  ? `${country.area.toLocaleString()} km²`
                  : "Unknown"}
              </dd>
            </div>
          </dl>

		  <div>
			<button
				type="button"
				onClick={() => toggleVisited(code!)}
				className={isVisited(code!) ? "visited-button is-visited" : "visited-button"}
				>
				{isVisited(code!) ? "Visited ✓" : "Mark as visited"}
		   </button>
		  </div>
<p className="visited-status">
  {isVisited(code!) ? "You have visited this country." : "Not visited yet."}
</p>
		  
	

          {country.maps?.googleMaps && (
            <a
              href={country.maps.googleMaps}
              target="_blank"
              rel="noreferrer"
              className="map-link"
            >
              Open in Google Maps
            </a>
          )}
        </div>
      </div>
    </section>
  );
}