// Controlled inputs: the parent (Shop) owns the state, this component only renders it.
export default function Filters({
  search,
  onSearch,
  categories,
  category,
  onCategory,
  sort,
  onSort,
  maxPrice,
  priceCeiling,
  onMaxPrice,
}) {
  return (
    <section className="filters" aria-label="Product filters">
      <div className="field field--search">
        <label htmlFor="search">Search</label>
        <input
          id="search"
          type="search"
          placeholder="Search by product name"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="sort">Sort by</label>
        <select id="sort" value={sort} onChange={(e) => onSort(e.target.value)}>
          <option value="default">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating">Top rated</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="price">
          Max price: <strong>${maxPrice}</strong>
        </label>
        <input
          id="price"
          type="range"
          min="0"
          max={priceCeiling}
          step="5"
          value={maxPrice}
          onChange={(e) => onMaxPrice(Number(e.target.value))}
        />
      </div>

      <div className="chips" role="group" aria-label="Categories">
        {["all", ...categories].map((c) => (
          <button
            key={c}
            className={`chip ${category === c ? "chip--active" : ""}`}
            aria-pressed={category === c}
            onClick={() => onCategory(c)}
          >
            {c === "all" ? "All" : c}
          </button>
        ))}
      </div>
    </section>
  );
}
