
function FilterSidebar({
  category,
  location,
  onCategoryChange,
  onLocationChange
}) {
  return (
    <div className="filter-sidebar">
      <h3>Filter Jobs</h3>

      <label>Category</label>
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="">All Categories</option>
        <option>Frontend</option>
        <option>Backend</option>
        <option>Full Stack</option>
      </select>

      <label>Location</label>
      <select
        value={location}
        onChange={(e) => onLocationChange(e.target.value)}
      >
        <option value="">All Locations</option>
        <option>India</option>
        <option>Remote</option>
      </select>
    </div>
  );
}

export default FilterSidebar;
