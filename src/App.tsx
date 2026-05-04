import { Component } from 'react';
import SearchSection from './components/SearchSection';
import ResultsSection, { type SearchItem } from './components/ResultsSection';
import { fetchItems } from './api';
import './App.css';

interface State {
  items: SearchItem[];
  isLoading: boolean;
  lastSuccessfulTerm: string; // Acceptance Criteria: input o'zgarmasa so'rov yubormaslik uchun
}

class App extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      items: [],
      isLoading: false,
      lastSuccessfulTerm: localStorage.getItem('lastSearchTerm') || ''
    };
  }

  async componentDidMount() {
    // Initial load: Feature 4 mantiqi
    this.performSearch(this.state.lastSuccessfulTerm);
  }

  // Feature 5: Qidiruvni bajarish funksiyasi
  performSearch = async (term: string) => {
    const trimmedTerm = term.trim();

    // Acceptance Criteria: Agar matn o'zgarmagan bo'lsa, hech narsa sodir bo'lmaydi
    if (trimmedTerm === this.state.lastSuccessfulTerm && this.state.items.length > 0) {
      return;
    }

    this.setState({ isLoading: true });

    try {
      const data = await fetchItems(trimmedTerm);
      
      // Acceptance Criteria: Trim qilingan qiymat local storage'ga saqlanadi
      // Bu mavjud termni overwrite (ustidan yozish) qiladi
      localStorage.setItem('lastSearchTerm', trimmedTerm);

      this.setState({ 
        items: data, 
        isLoading: false, 
        lastSuccessfulTerm: trimmedTerm 
      });
    } catch (error) {
      console.error("Fetch error:", error);
      this.setState({ items: [], isLoading: false });
    }
  };

  render() {
    return (
      <div className="app-container">
        {/* performSearch funksiyasini prop sifatida uzatamiz */}
        <SearchSection 
          onSearch={this.performSearch} 
          initialValue={this.state.lastSuccessfulTerm} 
        />
        <hr className="divider" />
        {this.state.isLoading ? (
          <div className="loader">Searching...</div>
        ) : (
          <ResultsSection items={this.state.items} />
        )}
      </div>
    );
  }
}

export default App;