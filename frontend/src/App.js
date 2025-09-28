import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [jumbledWord, setJumbledWord] = useState('');
  const [solutions, setSolutions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Auto-solve when user stops typing (debounced)
  useEffect(() => {
    if (!jumbledWord.trim()) {
      setSolutions([]);
      setError('');
      return;
    }

    const timeoutId = setTimeout(async () => {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`/api/v1/jumble/solve?word=${encodeURIComponent(jumbledWord)}`);
        const data = await response.json();
        
        if (response.ok) {
          setSolutions(data.solutions);
        } else {
          setError(data.error || 'Something went wrong');
        }
      } catch (err) {
        setError('Failed to connect to the server. Make sure the Rails API is running on port 3000.');
      } finally {
        setLoading(false);
      }
    }, 500); // 500ms delay

    return () => clearTimeout(timeoutId);
  }, [jumbledWord]);

  return (
    <div className="App">
      {/* Background Mars texture */}
      <div className="mars-background">
        <div className="mars-overlay" />
      </div>
      
      {/* Main content */}
      <div className="content">
        {/* Header */}
        <div className="header">
          <h1 className="title">
            Mars Word Solver
          </h1>
          <p className="subtitle">
            Unscramble jumbled words from the red planet
          </p>
        </div>

        {/* Main Input */}
        <div className="input-container">
          <div className="input-card">
            <div className="input-wrapper">
              <label htmlFor="jumbled-input" className="input-label">
                Enter jumbled letters
              </label>
              <input
                id="jumbled-input"
                type="text"
                value={jumbledWord}
                onChange={(e) => setJumbledWord(e.target.value)}
                placeholder="Enter jumbled word..."
                className="jumbled-input"
                autoComplete="off"
                spellCheck="false"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="results-container">
          {jumbledWord.trim() && (
            <div className="results-card">
              <div className="results-header">
                <h2 className="results-title">Possible Words</h2>
                {solutions.length === 0 && !loading ? (
                  <p className="no-matches">No matches found for "{jumbledWord}"</p>
                ) : (
                  <p className="results-count">
                    {loading ? 'Searching...' : `Found ${solutions.length} word${solutions.length !== 1 ? 's' : ''}`}
                  </p>
                )}
              </div>
              
              {solutions.length > 0 && (
                <div className="solutions-grid">
                  {solutions.map((solution, index) => (
                    <span key={index} className="solution-badge">
                      {solution.toUpperCase()}
                    </span>
                  ))}
                </div>
              )}

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}
            </div>
          )}

          {!jumbledWord.trim() && (
            <div className="welcome-message">
              <p className="welcome-text">🚀 Ready to solve</p>
              <p className="welcome-subtext">Type scrambled letters above to find matching words</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="footer">
          <p className="footer-text">Transmitting from Mars Base Alpha</p>
        </div>
      </div>
    </div>
  );
}

export default App;
