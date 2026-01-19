export default function CategoryFilter({ setCategory }) {
  return (
    <select onChange={e => setCategory(e.target.value)}>
      <option>All</option>
      <option>Work</option>
      <option>Study</option>
      <option>Personal</option>
    </select>
  );
}
