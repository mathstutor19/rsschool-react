import { Component, type ChangeEvent } from 'react';

interface Props {
  onSearch: (term: string) => void;
  initialValue: string;
}

interface State {
  searchTerm: string;
}

class SearchSection extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      searchTerm: this.props.initialValue,
    };
  }

  handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    this.setState({ searchTerm: event.target.value });
  };

  // Tugma bosilganda ishlaydi
  handleSearchClick = () => {
    this.props.onSearch(this.state.searchTerm);
  };

  render() {
    return (
      <section className="search-area">
        <h2>Search Pokémon</h2>
        <div className="search-controls">
          <input
            type="text"
            placeholder="e.g. pikachu"
            value={this.state.searchTerm}
            onChange={this.handleInputChange}
          />
          <button onClick={this.handleSearchClick}>Search</button>
        </div>
      </section>
    );
  }
}

export default SearchSection;