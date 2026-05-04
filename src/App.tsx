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
    
    // Feature 2 & 6: Dastlabki holatni Local Storage-dan o'qiymiz
    const savedTerm = localStorage.getItem('lastSearchTerm') || '';
    
    this.state = {
      items: [],
      isLoading: false,
      lastSuccessfulTerm: savedTerm,
      error: null
    };
  }

  // Feature 4: Ilova ilk bor yuklanganda ma'lumotni olib kelish
  async componentDidMount() {
    // Local storage-da so'z bo'lsa o'sha bo'yicha, bo'lmasa hamma itemlarni yuklaydi
    await this.performSearch(this.state.lastSuccessfulTerm);
  }

  // Feature 5 & 6: Qidiruv mantiqi va natijalarni saqlash
  performSearch = async (term: string) => {
    // Feature 5: Ortiqcha bo'shliqlarni olib tashlash (Trim)
    const trimmedTerm = term.trim();

    // Feature 5: Agar qidiruv so'zi o'zgarmagan bo'lsa, qayta so'rov yubormaslik
    if (
      trimmedTerm === this.state.lastSuccessfulTerm && 
      this.state.items.length > 0
    ) {
      return;
    }

    // Feature 7: Yuklanish indikatorini yoqish
    this.setState({ isLoading: true, error: null });

    try {
      // API orqali ma'lumot olish
      const data = await fetchItems(trimmedTerm);

      // Feature 6: Muvaffaqiyatli qidiruvdan so'ng termni Local Storage-ga saqlash
      localStorage.setItem('lastSearchTerm', trimmedTerm);

      // State-ni yangilash
      this.setState({
        items: data,
        isLoading: false,
        lastSuccessfulTerm: trimmedTerm
      });
    } catch (err) {
      // Feature 8 (kelgusida): Xatolikni boshqarish
      console.error("Xatolik yuz berdi:", err);
      this.setState({
        items: [],
        isLoading: false,
        error: "Ma'lumotlarni yuklashda xatolik yuz berdi."
      });
    }
  };

  render() {
    const { items, isLoading, lastSuccessfulTerm, error } = this.state;

    return (
      <div className="app-container">
        {/* Feature 1 & 5: Tepada qidiruv bo'limi */}
        <SearchSection 
          onSearch={this.performSearch} 
          initialValue={lastSuccessfulTerm} 
        />

        <hr className="divider" />

        {/* Feature 1 & 3 & 7: Pastda natijalar bo'limi yoki Loader */}
        <main className="main-content">
          {error && <div className="error-message">{error}</div>}
          
          {isLoading ? (
            <Loader />
          ) : (
            <ResultsSection items={items} />
          )}
        </main>
      </div>
    );
  }
}

export default App;