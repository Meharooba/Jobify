
import { useState } from "react";
import { useJobs } from "../context/JobContext";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const { setSearchTerm } = useJobs();
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    setSearchTerm(keyword.trim());
    navigate("/jobs");
  }

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Search jobs by keyword..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;
