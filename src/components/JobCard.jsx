
import { Link } from "react-router-dom";
import { useJobs } from "../context/JobContext";

function JobCard({ job }) {
  const { savedJobs, toggleSaveJob } = useJobs();

  const isSaved = savedJobs.some(
    (savedJob) => String(savedJob.id) === String(job.id)
  );

  return (
    <div className="job-card">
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
        className={`save-job-btn ${isSaved ? "saved" : ""}`}
        onClick={() => toggleSaveJob(job)}
        aria-label={isSaved ? "Remove saved job" : "Save job"}
        title={isSaved ? "Remove saved job" : "Save job"}
      >
        <svg
          viewBox="0 0 24 24"
          width="23"
          height="23"
          fill={isSaved ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z" />
        </svg>
      </button>
    </div>
  );
}

export default JobCard;
