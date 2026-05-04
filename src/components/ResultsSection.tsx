import { Component } from 'react';

// API yoki yuqori komponentdan keladigan har bir element interfeysi
export interface SearchItem {
  name: string;
  description: string;
}

interface Props {
  items: SearchItem[];
}

class ResultsSection extends Component<Props> {
  render() {
    const { items } = this.props;

    return (
      <section className="results-area">
        <h2 className="section-title">Results</h2>
        <div className="results-container">
          {items.length > 0 ? (
            <div className="results-list">
              {items.map((item, index) => (
                <article key={index} className="result-card">
                  <h3 className="result-name">{item.name}</h3>
                  <p className="result-description">{item.description}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No results found yet. Start searching to explore items!</p>
            </div>
          )}
        </div>
      </section>
    );
  }
}

export default ResultsSection;