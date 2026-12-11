
import axios from "axios";

const API_URL = "https://remotive.com/api/remote-jobs";

const CACHE_KEY = "jobify_jobs";
const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export async function fetchJobs() {
  // 1. Check whether jobs are already saved in localStorage
  const cachedData = localStorage.getItem(CACHE_KEY);

  if (cachedData) {
    try {
      const parsedData = JSON.parse(cachedData);

      // 2. Use cached jobs if they are less than 24 hours old
      if (
        Date.now() - parsedData.timestamp < CACHE_DURATION &&
        Array.isArray(parsedData.jobs)
      ) {
        return parsedData.jobs;
      }
    } catch {
      localStorage.removeItem(CACHE_KEY);
    }
  }

  // 3. Request jobs from the Remotive API
  const response = await axios.get(API_URL, {
    params: {
      limit: 20
    }
  });

  // 4. Convert API data into Jobify's job format
  const jobs = response.data.jobs.map((job) => ({
    id: String(job.id),
    title: job.title || "Untitled Job",
    company: job.company_name || "Company not listed",
    location: job.candidate_required_location || "Remote",
    category: job.category || "Other",
    jobType: job.job_type || "Not specified",
    description: job.description || "No description available.",
    url: job.url || "",
    salary: job.salary || "Not specified"
  }));

  // 5. Save jobs in localStorage for 24 hours
  localStorage.setItem(
    CACHE_KEY,
    JSON.stringify({
      timestamp: Date.now(),
      jobs: jobs
    })
  );

  return jobs;
}
