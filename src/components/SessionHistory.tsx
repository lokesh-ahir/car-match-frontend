import type { HistoryEntry } from '../types';

interface SessionHistoryProps {
  history: HistoryEntry[];
  onSelectEntry: (entry: HistoryEntry) => void;
}

function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export default function SessionHistory({ history, onSelectEntry }: SessionHistoryProps) {
  if (history.length === 0) {
    return (
      <div className="session-history">
        <h3 className="session-history__title">Query History</h3>
        <p className="session-history__empty">No queries yet. Try searching for a car!</p>
      </div>
    );
  }

  return (
    <div className="session-history">
      <h3 className="session-history__title">Query History</h3>
      <ul className="session-history__list" role="list">
        {history.map((entry) => (
          <li key={entry.id} className="session-history__item">
            <button
              className="session-history__button"
              onClick={() => onSelectEntry(entry)}
              type="button"
              aria-label={`View results for: ${entry.query}`}
            >
              <span className="session-history__query">{entry.query}</span>
              <span className="session-history__time">{formatTimestamp(entry.timestamp)}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
