interface Props {
  genres: string[];
  selected: string;
  onChange: (genre: string) => void;
}

const GenreFilter = ({ genres, selected, onChange }: Props) => (
  <select value={selected} onChange={(e) => onChange(e.target.value)}>
    <option value="">Все жанры</option>
    {genres.map((g) => (
      <option key={g} value={g}>
        {g}
      </option>
    ))}
  </select>
);

export default GenreFilter;
