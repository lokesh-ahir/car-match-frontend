interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  const isNetworkError = message.toLowerCase().includes('unreachable') ||
    message.toLowerCase().includes('network') ||
    message.toLowerCase().includes('connection');

  return (
    <div className="error-message" role="alert" aria-live="assertive">
      <span className="error-icon" aria-hidden="true">⚠️</span>
      <div className="error-content">
        <p className="error-text">{message}</p>
        {isNetworkError && (
          <p className="error-hint">Please check your internet connection and try again.</p>
        )}
        {onRetry && (
          <button
            type="button"
            className="error-retry-button"
            onClick={onRetry}
          >
            Retry
          </button>
        )}
      </div>
    </div>
  );
}
