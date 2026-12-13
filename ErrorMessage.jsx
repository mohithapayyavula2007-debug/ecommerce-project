export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state state--error" role="alert">
      <p>
        <strong>Couldn’t load the data.</strong> {message}
      </p>
      {onRetry && (
        <button className="btn" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}
