export const toggleFavorite = (
  setFavorites: React.Dispatch<React.SetStateAction<number[]>>,
  id: number,
) => {
  setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
};
