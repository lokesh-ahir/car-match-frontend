import { useState, type FormEvent } from 'react';

interface QueryInputProps {
  onSubmit: (query: string) => void;
  isLoading: boolean;
}

export function QueryInput({ onSubmit, isLoading }: QueryInputProps) {
  const [query, setQuery] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!query.trim()) {
      setValidationError('Please enter a query to get car recommendations.');
      return;
    }

    setValidationError('');
    onSubmit(query.trim());
  };

  return (
    <form className="query-input" onSubmit={handleSubmit}>
      <label htmlFor="query-field" className="query-input__label">
        Describe your ideal car
      </label>
      <textarea
        id="query-field"
        className="query-input__field"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          if (validationError) setValidationError('');
        }}
        maxLength={500}
        placeholder="e.g. I need a safe family SUV under 15 lakhs with good mileage"
        disabled={isLoading}
        rows={3}
        aria-describedby={validationError ? 'query-error' : undefined}
        aria-invalid={validationError ? true : undefined}
      />
      <div className="query-input__footer">
        <span className="query-input__char-count">
          {query.length}/500
        </span>
        {validationError && (
          <span id="query-error" className="query-input__error" role="alert">
            {validationError}
          </span>
        )}
      </div>
      <button
        type="submit"
        className="query-input__submit"
        disabled={isLoading}
      >
        {isLoading ? 'Finding cars...' : 'Get Recommendations'}
      </button>
    </form>
  );
}
