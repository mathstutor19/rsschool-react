import { Component } from 'react';
import SearchSection from './components/SearchSection';
import ResultsSection, { type SearchItem } from './components/ResultsSection';
import Loader from './components/Loader';
import { fetchItems } from './api';
import './App.css';

interface State {
  items: SearchItem[];
  isLoading: boolean;
  lastSuccessfulTerm: string;
  error: string | null;
}

class App extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    
    // Feature 2: Local storage'dan avvalgi qidiruvni yuklash
    const savedTerm = localStorage.getItem('lastSearchTerm') || '';
    
    this.state = {
      items: [],
      isLoading: false,
      lastSuccessfulTerm: savedTerm,
      error: null
    };
  }

  // Feature 4: Initial Data Load
  async componentDidMount() {
    await this.performSearch(this.state.lastSuccessfulTerm);
  }

  // Feature 5, 6 & 8: Qidiruv mantiqi, Saqlash va Xatolikni boshqarish
  performSearch = async (term: string) => {
    // Feature 5: Trim (ortiqcha bo'shliqlarni olib tashlash)
    const trimmedTerm = term.trim();

    // Feature 5: Agar matn o'zgarmagan bo'lsa, so'rov yubormaslik
    if (
      trimmedTerm === this.state.lastSuccessfulTerm && 
      this.state.items.length > 0
    ) {
      return;
    }

    // Feature 7 & 8: Yuklashni boshlash va xatolikni tozalash
    this.setState({ isLoading: true, error: null });

    try {
      const data = await fetchItems(trimmedTerm);

      // Feature 6: Muvaffaqiyatli qidiruvni Local Storage-ga saqlash
      localStorage.setItem('lastSearchTerm', trimmedTerm);

      this.setState({
        items: data,
        isLoading: false,
        lastSuccessfulTerm: trimmedTerm,
        error: null
      });
    } catch (err: any) {
      // Feature 8: 4xx/5xx xatolarni foydalanuvchiga tushunarli ko'rsatish
      this.setState({
        items: [],
        isLoading: false,
        error: err.message || "Something went wrong. Please try again."
      });
    }
  };

  render() {
    const { items, isLoading, lastSuccessfulTerm, error } = this.state;

    return (
      <div className="app-container">
        {/* Feature 1: Search Section (Top) */}
        <header>
          <SearchSection 
            onSearch={this.performSearch} 
            initialValue={lastSuccessfulTerm} 
          />
        </header>

        <hr className="divider" />

        {/* Feature 1: Results Section (Bottom) */}
        <main className="main-content">
          {/* Feature 8: Error Message UI */}
          {error && (
            <div className="error-banner">
              <strong>Error:</strong> {error}
            </div>
          )}

          {/* Feature 7: Loading Indicator */}
          {isLoading ? (
            <Loader />
          ) : (
            // Faqat xatolik bo'lmaganda natijalarni ko'rsatish
            !error && <ResultsSection items={items} />
          )}
        </main>
      </div>
    );
  }
}

export default App;