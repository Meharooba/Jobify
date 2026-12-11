
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useJobs } from "../context/JobContext";

function JobDetails() {
  const { id } = useParams();
  const { jobs, loading, addApplication } = useJobs();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    resumeLink: ""
  });

  const [submitted, setSubmitted] = useState(false);

  if (loading) {
    return <p>Loading job details...</p>;
  }

  const job = jobs.find((item) => String(item.id) === id);

  if (!job) {
    return (
      <div className="job-details">
        <h2>Job not found</h2>
        <Link to="/jobs">Back to Jobs</Link>
      </div>
    );
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    addApplication({
      ...formData,
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      submittedAt: new Date().toISOString()
    });

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      resumeLink: ""
    });
  }

  return (
    <div className="job-details">
      <h1>{job.title}</h1>
      <h3>{job.company}</h3>

      <p>Location: {job.location}</p>
      <p>Category: {job.category}</p>
      <p>Job Type: {job.jobType}</p>
      <p>Salary: {job.salary || "Not specified"}</p>

      <h2>Job Description</h2>

      <div dangerouslySetInnerHTML={{ __html: job.description }} />

      <a
        href={job.url}
        target="_blank"
        rel="noopener noreferrer"
        className="view-job-btn"
      >
        View Original Job ↗
      </a>

      <div className="application-form-section">
        <h2>Apply for this Job</h2>

        {submitted && (
          <p>Application submitted successfully!</p>
        )}

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            required
          />

          <label>Resume / Portfolio Link</label>
          <input
            type="url"
            name="resumeLink"
            value={formData.resumeLink}
            onChange={handleChange}
            placeholder="https://example.com"
            required
          />

          <button type="submit" className="apply-job-btn">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}

export default JobDetails;
