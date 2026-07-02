interface LoadingIndicatorProps {
  message?: string;
}

export default function LoadingIndicator({ message = 'Loading recommendations...' }: LoadingIndicatorProps) {
  return (
    <div className="loading-indicator" role="status" aria-live="polite">
      <div className="loading-spinner" aria-hidden="true" />
      <p className="loading-message">{message}</p>
    </div>
  );
}
