import { useState } from 'react';
import './App.css';
import type { CarRecommendation, HistoryEntry } from './types';
import { fetchRecommendations, ApiError, NetworkError } from './services/api';
import { QueryInput } from './components/QueryInput';
import { RecommendationCard } from './components/RecommendationCard';
import SessionHistory from './components/SessionHistory';
import LoadingIndicator from './components/LoadingIndicator';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<CarRecommendation[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [lastQuery, setLastQuery] = useState('');

  const handleSubmit = async (query: string) => {
    setIsLoading(true);
    setError(null);
    setLastQuery(query);

    try {
      const recommendations = await fetchRecommendations(query);
      setResults(recommendations);

      const entry: HistoryEntry = {
        id: crypto.randomUUID(),
        query,
        results: recommendations,
        timestamp: Date.now(),
      };
      setHistory((prev) => [...prev, entry]);
    } catch (err) {
      if (err instanceof NetworkError) {
        setError(err.message);
      } else if (err instanceof ApiError) {
        setError(err.serverMessage);
      } else {
        setError('Something went wrong. Please try again.');
      }
      setResults(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    if (lastQuery) {
      handleSubmit(lastQuery);
    }
  };

  const handleSelectHistory = (entry: HistoryEntry) => {
    setResults(entry.results);
    setError(null);
  };

  return (
    <div className="app">
      <aside className="app__sidebar">
        <SessionHistory history={history} onSelectEntry={handleSelectHistory} />
      </aside>

      <main className="app__main">
        <header className="app__header">
          <h1 className="app__title">Car Recommendation Tool</h1>
          <p className="app__subtitle">
            Describe your ideal car and get personalized recommendations
          </p>
        </header>

        <section className="app__query">
          <QueryInput onSubmit={handleSubmit} isLoading={isLoading} />
        </section>

        <section className="app__results">
          {isLoading && <LoadingIndicator message="Finding the best cars for you..." />}

          {error && !isLoading && (
            <ErrorMessage message={error} onRetry={handleRetry} />
          )}

          {results && !isLoading && !error && (
            <div className="app__recommendations">
              {results.map((recommendation, index) => (
                <RecommendationCard
                  key={`${recommendation.brand}-${recommendation.model}-${index}`}
                  recommendation={recommendation}
                  rank={index + 1}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
