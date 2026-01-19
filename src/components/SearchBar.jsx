export default function SearchBar({ setSearch }) {
  return (
    <input
      className="search"
      placeholder="Search notes..."
      onChange={e => setSearch(e.target.value)}
    />
  );
}
