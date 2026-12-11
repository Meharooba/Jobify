
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import { useJobs } from "../context/JobContext";

function Home() {
  const { jobs, loading } = useJobs();

  return (
    <div className="home">

      {/* HERO SECTION */}

      <section className="hero-section">

        <div className="hero-content">

          <span className="hero-label">
            YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h1>
            Don't just find a job.
            <span> Find your place.</span>
          </h1>

          <p>
            Discover opportunities that match your ambitions.
            Explore new possibilities and take the next step
            towards a career you love.
          </p>

          <SearchBar />

          <Link to="/jobs" className="hero-link">
            Explore all opportunities →
          </Link>

        </div>

        <div className="hero-visual">

          <div className="visual-card">

            <span className="visual-icon">✦</span>

            <p className="visual-small">
              YOUR CAREER, YOUR WAY
            </p>

            <h2>
              Make your next move a meaningful one.
            </h2>

            <div className="visual-line"></div>

            <p className="visual-bottom">
              New opportunities. Fresh beginnings.
            </p>

          </div>

        </div>

      </section>

      {/* STATISTICS SECTION */}

      <section className="stats-section">

        <div className="stat-item">
          <h2>
            {loading ? "..." : `${jobs.length}+`}
          </h2>
          <p>Opportunities to explore</p>
        </div>

        <div className="stat-item">
          <h2>01</h2>
          <p>Start with your next step</p>
        </div>

        <div className="stat-item">
          <h2>∞</h2>
          <p>Possibilities ahead</p>
        </div>

      </section>

      {/* JOBIFY INFORMATION SECTION */}

      <section className="journey-section">

        <div className="journey-heading">

          <span>THE JOBIFY EXPERIENCE</span>

          <h2>
            A little less searching.
            A lot more discovering.
          </h2>

          <p>
            Your job search doesn't have to feel overwhelming.
            Jobify helps you keep your opportunities organised
            from discovery to application.
          </p>

        </div>

        <div className="journey-cards">

          <div className="journey-card">

            <span className="journey-number">01</span>

            <h3>Discover</h3>

            <p>
              Explore job opportunities and find roles that
              match your interests and skills.
            </p>

          </div>

          <div className="journey-card journey-card-highlight">

            <span className="journey-number">02</span>

            <h3>Save</h3>

            <p>
              Bookmark interesting opportunities and keep
              your favourite jobs in one place.
            </p>

          </div>

          <div className="journey-card">

            <span className="journey-number">03</span>

            <h3>Stay organised</h3>

            <p>
              Track your demo applications and manage your
              job-search progress through your dashboard.
            </p>

          </div>

        </div>

      </section>

      {/* FINAL CALL TO ACTION */}

      <section className="home-cta">

        <div>

          <span>YOUR FUTURE IS WAITING</span>

          <h2>
            Ready to make your next move?
          </h2>

        </div>

        <Link to="/jobs">
          Find your opportunity →
        </Link>

      </section>

    </div>
  );
}

export default Home;
