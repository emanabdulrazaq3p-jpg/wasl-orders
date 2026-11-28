export default function Controls({
  searchQuery,
  onSearchChange,
  sortBy,
  sortOrder,
  onSortChange,
}) {
  return (
    <section className="toolbar" aria-label="البحث والترتيب">
      <div className="search-box">
        <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          className="search-field"
          placeholder="ابحث باسم الزبون..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="البحث باسم الزبون"
        />
        {searchQuery && (
          <button
            type="button"
            className="clear-search"
            onClick={() => onSearchChange("")}
            aria-label="مسح البحث"
          >
            ✕
          </button>
        )}
      </div>

      <div className="toolbar-actions">
        <div className="sort-pills">
          <span className="sort-caption">ترتيب حسب:</span>
          <button
            type="button"
            className={`pill-btn ${sortBy === "date" ? "is-active" : ""}`}
            onClick={() => onSortChange("date")}
          >
            التاريخ
            <span className="sort-arrow">{sortBy === "date" ? (sortOrder === "desc" ? "↓" : "↑") : "↕"}</span>
          </button>

          <button
            type="button"
            className={`pill-btn ${sortBy === "amount" ? "is-active" : ""}`}
            onClick={() => onSortChange("amount")}
          >
            المبلغ
            <span className="sort-arrow">{sortBy === "amount" ? (sortOrder === "desc" ? "↓" : "↑") : "↕"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
