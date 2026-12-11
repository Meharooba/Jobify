
import { useJobs } from "../context/JobContext";

function Dashboard() {
  const { jobs, savedJobs, applications, loading } = useJobs();

  return (
    <div className="dashboard-page">
      <h1>My Dashboard</h1>

      <p className="dashboard-description">
        Welcome to your Jobify dashboard. Here's your job search overview.
      </p>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>{savedJobs.length}</h3>
          <p>Saved Jobs</p>
        </div>

        <div className="stat-card">
          <h3>{applications.length}</h3>
          <p>Applications</p>
        </div>

        <div className="stat-card">
          <h3>{loading ? "..." : jobs.length}</h3>
          <p>Available Jobs</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
