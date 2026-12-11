
import { createContext, useContext, useState, useEffect } from "react";

import { fetchJobs } from "../services/jobApi";
import sampleJobs from "../data/sampleJobs";
import { useAuth } from "./AuthContext";

const JobContext = createContext();

export function JobProvider({ children }) {
  const { user } = useAuth();

  const userKey = user?.email ? user.email.toLowerCase() : null;

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [savedJobs, setSavedJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loadedUserKey, setLoadedUserKey] = useState(null);

  // Load jobs from the API
  useEffect(() => {
    async function loadJobs() {
      try {
        setLoading(true);
        setError("");

        const data = await fetchJobs();
        setJobs(data);
      } catch (err) {
        console.error("Error fetching jobs:", err);

        setJobs(sampleJobs);
        setError("Unable to load live jobs. Showing sample jobs instead.");
      } finally {
        setLoading(false);
      }
    }

    loadJobs();
  }, []);

  // Load saved jobs and applications for the logged-in user
  useEffect(() => {
    if (!userKey) {
      setSavedJobs([]);
      setApplications([]);
      setLoadedUserKey(null);
      return;
    }

    try {
      const userSavedJobs = JSON.parse(
        localStorage.getItem(`jobify_saved_jobs_${userKey}`)
      ) || [];

      const userApplications = JSON.parse(
        localStorage.getItem(`jobify_applications_${userKey}`)
      ) || [];

      setSavedJobs(userSavedJobs);
      setApplications(userApplications);
    } catch {
      setSavedJobs([]);
      setApplications([]);
    }

    setLoadedUserKey(userKey);
  }, [userKey]);

  // Save data separately for each user
  useEffect(() => {
    if (!userKey || loadedUserKey !== userKey) return;

    localStorage.setItem(
      `jobify_saved_jobs_${userKey}`,
      JSON.stringify(savedJobs)
    );

    localStorage.setItem(
      `jobify_applications_${userKey}`,
      JSON.stringify(applications)
    );
  }, [savedJobs, applications, userKey, loadedUserKey]);

  function toggleSaveJob(job) {
    setSavedJobs((previousJobs) => {
      const alreadySaved = previousJobs.some(
        (savedJob) => String(savedJob.id) === String(job.id)
      );

      if (alreadySaved) {
        return previousJobs.filter(
          (savedJob) => String(savedJob.id) !== String(job.id)
        );
      }

      return [...previousJobs, job];
    });
  }

  function addApplication(application) {
    setApplications((previousApplications) => [
      ...previousApplications,
      application
    ]);
  }

  return (
    <JobContext.Provider
      value={{
        jobs,
        loading,
        error,
        searchTerm,
        setSearchTerm,
        savedJobs,
        toggleSaveJob,
        applications,
        addApplication
      }}
    >
      {children}
    </JobContext.Provider>
  );
}

export function useJobs() {
  return useContext(JobContext);
}
