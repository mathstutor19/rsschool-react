export const fetchItems = async (searchTerm: string = '') => {
  const url = searchTerm 
    ? `https://pokeapi.co/api/v2/pokemon/${searchTerm.toLowerCase().trim()}`
    : `https://pokeapi.co/api/v2/pokemon?limit=20`;

  const response = await fetch(url);

  // Feature 8: 4xx yoki 5xx xatolarni tekshirish
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("Hech narsa topilmadi. Iltimos, boshqa so'z yozib ko'ring.");
    }
    throw new Error("Serverda xatolik yuz berdi. Keyinroq qayta urinib ko'ring.");
  }
  
  const data = await response.json();

  if (searchTerm) {
    return [{
      name: data.name,
      description: `Height: ${data.height}, Weight: ${data.weight}`
    }];
  }

  return data.results.map((item: { name: string; url: string }) => ({
    name: item.name,
    description: `URL: ${item.url}`
  }));
};