function FilterBar({ setFilter }) {
  return (
    <div className="filter">
      <button onClick={() => setFilter("All")}>All</button>
      <button onClick={() => setFilter("Sale")}>Sale</button>
      <button onClick={() => setFilter("Rent")}>Rent</button>
    </div>
  );
}

export default FilterBar;