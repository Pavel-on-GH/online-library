interface Props {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar = ({ value, onChange }: Props) => (
  <input
    type="text"
    placeholder="Поиск по названию или автору"
    value={value}
    onChange={(e) => onChange(e.target.value)}
  />
);

export default SearchBar;
