export function LoadingState({ message = 'Loading…' }) {
  return (
    <div className="state-loading">
      <div className="state-loading__spinner" aria-hidden />
      <p>{message}</p>
    </div>
  );
}
