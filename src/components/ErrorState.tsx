type ErrorStateProps = {
  title?: string;
  message?: string;
};

export function ErrorState({
  title = "Something went wrong",
  message = "Please try again later."
}: ErrorStateProps) {
  return (
    <div className="state-card state-card--error">
      <h2>{title}</h2>
      <p>{message}</p>
    </div>
  );
}