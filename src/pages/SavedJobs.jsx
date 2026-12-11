
import { Link } from "react-router-dom";
import { useJobs } from "../context/JobContext";

function SavedJobs() {
  const { savedJobs, toggleSaveJob } = useJobs();

  return (
    <div className="saved-jobs-page">
      <h1>My Saved Jobs</h1>

      <p className="saved-description">
        Keep track of the opportunities you are interested in.
      </p>

      <div className="saved-jobs-list">
        {savedJobs.length === 0 ? (
          <>
            <p>No saved jobs yet.</p>
            <p>Explore jobs and bookmark the ones you like!</p>
          </>
        ) : (
          savedJobs.map((job) => (
            <div className="job-card" key={job.id}>
              <h3>{job.title}</h3>

              <p>Company: {job.company}</p>
              <p>Location: {job.location}</p>
              <p>Category: {job.category}</p>
              <p>Job Type: {job.jobType}</p>
              <p>Salary: {job.salary || "Not specified"}</p>

              <Link to={`/jobs/${job.id}`} className="view-job-btn">
                View Details
              </Link>

              <button
                type="button"
                className="save-job-btn saved"
                onClick={() => toggleSaveJob(job)}
                aria-label="Remove saved job"
                title="Remove saved job"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="23"
                  height="23"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default SavedJobs;
