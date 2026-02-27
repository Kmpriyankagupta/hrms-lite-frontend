export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state-error">
      <p className="state-error__message">{message}</p>
      {onRetry && (
        <button type="button" className="btn btn--secondary btn--sm" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
