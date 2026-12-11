
import { useState } from "react";

import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import FilterSidebar from "../components/FilterSidebar";
import Loading from "../components/Loading";

import { useJobs } from "../context/JobContext";

function Jobs() {
  const { jobs, loading, error, searchTerm } = useJobs();

  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch = `${job.title} ${job.company} ${job.category} ${job.description}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory = category
      ? job.category.toLowerCase().includes(category.toLowerCase())
      : true;

    const matchesLocation = location
      ? location.toLowerCase() === "remote"
        ? job.location.toLowerCase().includes("remote")
        : job.location.toLowerCase().includes(location.toLowerCase())
      : true;

    return matchesSearch && matchesCategory && matchesLocation;
  });

  return (
    <div className="jobs-page">
      <h1>Available Jobs</h1>

      <SearchBar />

      {error && <p>{error}</p>}

      {loading ? (
        <Loading />
      ) : jobs.length === 0 ? (
        <p>No jobs available right now.</p>
      ) : (
        <div className="jobs-container">
          <FilterSidebar
            category={category}
            location={location}
            onCategoryChange={setCategory}
            onLocationChange={setLocation}
          />

          <div className="job-list">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))
            ) : (
              <p>No matching jobs found.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Jobs;
