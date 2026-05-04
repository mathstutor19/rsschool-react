export const fetchItems = async (searchTerm: string = '') => {
  // PokeAPI da qidiruv biroz o'zgacha, shuning uchun soddalashtirilgan mantiq:
  const url = searchTerm 
    ? `https://pokeapi.co/api/v2/pokemon/${searchTerm.toLowerCase().trim()}`
    : `https://pokeapi.co/api/v2/pokemon?limit=20`;

  const response = await fetch(url);
  if (!response.ok) throw new Error('Network response was not ok');
  
  const data = await response.json();

  // Agar bitta pokemon qaytsa (qidiruv bo'lsa), uni massivga o'raymiz
  if (searchTerm) {
    return [{
      name: data.name,
      description: `Height: ${data.height}, Weight: ${data.weight}, Base experience: ${data.base_experience}`
    }];
  }

  // Agar ro'yxat qaytsa
  return data.results.map((item: { name: string; url: string }) => ({
    name: item.name,
    description: `URL: ${item.url}`
  }));
};