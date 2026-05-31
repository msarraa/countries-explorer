type RegionBadgeProps = {
  region: string;
};

export function RegionBadge({ region }: RegionBadgeProps) {
  const regionClassName = region.toLowerCase();

  return (
    <span className={`region-badge region-badge--${regionClassName}`}>
      {region}
    </span>
  );
}