
import { Link } from "react-router-dom";
import { useJobs } from "../context/JobContext";

function MyApplications() {
  const { applications } = useJobs();

  return (
    <div className="applications-page">
      <h1>My Applications</h1>

      <p className="applications-description">
        Track all the jobs you have applied for.
      </p>

      <div className="applications-list">
        {applications.length === 0 ? (
          <>
            <p>No applications yet.</p>
            <p>Your submitted job applications will appear here.</p>
          </>
        ) : (
          applications.map((application, index) => (
            <div className="job-card" key={`${application.jobId}-${index}`}>
              <h3>{application.jobTitle}</h3>

              <p>Company: {application.company}</p>
              <p>Name: {application.name}</p>
              <p>Email: {application.email}</p>
              <p>Phone: {application.phone}</p>

              <p>
                Resume / Portfolio:{" "}
                <a
                  href={application.resumeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Link
                </a>
              </p>

              <p>
                Applied on:{" "}
                {new Date(application.submittedAt).toLocaleDateString()}
              </p>

              <Link
                to={`/jobs/${application.jobId}`}
                className="view-job-btn"
              >
                View Job
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyApplications;
