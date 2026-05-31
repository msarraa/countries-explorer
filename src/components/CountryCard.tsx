import { Link } from "react-router-dom";
import type { CountryListItem } from "../types/country";
import { RegionBadge } from "./RegionBadge";
import { useVisitedCountries } from "../hooks/useVisitedCountries";

type CountryCardProps = {
	country: CountryListItem;
};

export function CountryCard({
	country,
	}: CountryCardProps) {
	const { isVisited } = useVisitedCountries();
	const visited = isVisited(country.cca3);
	return (
		<article className="country-card">
			<Link 
			to={`/countries/${country.cca3}`}
			className="country-card_Link"
			aria-label={`Read more about ${country.name.common}`}
			>

				<img
				src={country.flags.svg}
				alt={country.flags.alt ?? `Flag of ${country.name.common}`}
				className="country-caard_flag"
				/>

				<div className="country-card_content">
					<div className="country-card_badges">
						<RegionBadge region={country.region} />

						{visited && (
							<div className="country-card_visited">
								<span className="country-card_visited-icon">✓</span>
								<span>Visited</span>
							</div>
						)}
					</div>

						<h2 className="country-card_title">
							{country.name.common}
						</h2>

						<p className="country-card_population">
							<span>Population: </span>
      						<strong>{country.population.toLocaleString()}</strong>
						</p>
						
				</div>
			</Link>

		</article>
		
	);
}