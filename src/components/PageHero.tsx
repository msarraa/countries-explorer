type PageHeroProps = {
  kicker?: string;
  title: string;
  summary?: string;
};

export function PageHero({
  kicker,
  title,
  summary
}: PageHeroProps) {
  return (
    <header className="page-hero">
      <div>
        {kicker && (
          <p className="page-kicker">
            {kicker}
          </p>
        )}

        <h1>{title}</h1>
      </div>

      {summary && (
        <p className="page-summary">
          {summary}
        </p>
      )}
    </header>
  );
}