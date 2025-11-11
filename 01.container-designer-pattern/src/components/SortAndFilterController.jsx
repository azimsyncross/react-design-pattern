const SortAndFilterController = ({ filterText, onFilter, onSort }) => {
  return (
    <div>
      <input
        type="text"
        placeholder="Filter products..."
        value={filterText}
        onChange={onFilter}
      />
      <button onClick={() => onSort("asc")}>Sort by Price Asc</button>
      <button onClick={() => onSort("desc")}>Sort by Price Desc</button>
    </div>
  );
};

export default SortAndFilterController;
