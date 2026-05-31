type LoadingStateProps = {
  message?: string;
};

export function LoadingState({ message = "Loading..." }: LoadingStateProps) {
  return (
    <div className="state-card">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
}