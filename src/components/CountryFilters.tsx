export type SortOption = "name" | "population";

type CountryFiltersProps = {
  searchQuery?: string;
  onSearchChange?: (value: string) => void;

  selectedRegion: string;
  onRegionChange: (value: string) => void;
  regions: string[];

  sortBy?: SortOption;
  onSortChange?: (value: SortOption) => void;

  showSearch?: boolean;
  showSort?: boolean;
};

export function CountryFilters({
  searchQuery = "",
  onSearchChange,
  selectedRegion,
  onRegionChange,
  regions,
  sortBy = "name",
  onSortChange,
  showSearch = false,
  showSort = false
}: CountryFiltersProps) {
  return (
    <div className="country-filters">
      {showSearch && (
        <label className="country-filters__field">
          <span className="country-filters__label">
            Search countries
          </span>

          <input
            type="search"
            value={searchQuery}
            onChange={(event) =>
              onSearchChange?.(event.target.value)
            }
            placeholder="Search by country name..."
          />
        </label>
      )}

      <label className="country-filters__field">
        <span className="country-filters__label">
          Region
        </span>

        <select
          value={selectedRegion}
          onChange={(event) =>
            onRegionChange(event.target.value)
          }
        >
          {regions.map((region) => (
            <option key={region} value={region}>
              {region === "All"
                ? "All regions"
                : region}
            </option>
          ))}
        </select>
      </label>

      {showSort && (
        <label className="country-filters__field">
          <span className="country-filters__label">
            Sort by
          </span>

          <select
            value={sortBy}
            onChange={(event) =>
              onSortChange?.(
                event.target.value as SortOption
              )
            }
          >
            <option value="name">
              Name A-Z
            </option>

            <option value="population">
              Population high-low
            </option>
          </select>
        </label>
      )}
    </div>
  );
}