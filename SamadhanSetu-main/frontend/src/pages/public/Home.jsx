import { Link } from 'react-router-dom'
import '../../App.css'

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero" id="home">
        <span className="hero-badge">
          A platform for collaborative problem solving
        </span>

        <h1>From Local Problems to Real Solutions</h1>
        <h2>Every problem deserves a solution.</h2>

        <p>
          SamadhanSetu connects citizens, universities,
          government and industry to transform real-world
          challenges into meaningful solutions.
        </p>

        <div className="hero-actions">
          <Link to="/report-problem" className="btn btn-primary">
            Report a Problem
          </Link>

          <a href="#stakeholders" className="btn btn-secondary">
            Partner With Us
          </a>
        </div>
      </section>

      {/* Stakeholder Cards */}
      <section className="section" id="stakeholders">
        <div className="section-heading">
          <span className="section-label">OUR COMMUNITY</span>
          <h2>One Platform, Multiple Stakeholders</h2>
          <p>
            Everyone has a role in turning community challenges
            into practical solutions.
          </p>
        </div>

        <div className="features">
          <article className="feature-card" id="problems">
            <div className="card-icon citizen-icon">01</div>
            <h3>For Citizens</h3>
            <p>
              Report local problems, share supporting evidence
              and follow the progress of your submissions.
            </p>
            <a href="#how-it-works" className="card-link">
              Learn how it works →
            </a>
          </article>

          <article className="feature-card">
            <div className="card-icon university-icon">02</div>
            <h3>For Universities</h3>
            <p>
              Discover real-world challenges, form student teams
              and develop solutions with faculty mentorship.
            </p>
            <a href="#how-it-works" className="card-link">
              Explore collaboration →
            </a>
          </article>

          <article className="feature-card">
            <div className="card-icon industry-icon">03</div>
            <h3>For Industry</h3>
            <p>
              Support promising solutions through funding,
              mentorship, technical resources and pilot projects.
            </p>
            <a href="#how-it-works" className="card-link">
              Discover opportunities →
            </a>
          </article>
        </div>
      </section>

      {/* How It Works */}
      <section className="process-section" id="how-it-works">
        <div className="section-heading">
          <span className="section-label">THE PROCESS</span>
          <h2>From Reporting to Resolution</h2>
          <p>
            A transparent workflow helps move problems towards
            practical, measurable solutions.
          </p>
        </div>

        <div className="process-grid">
          <article className="process-card">
            <span>01</span>
            <h3>Report</h3>
            <p>Citizens submit a problem with details and evidence.</p>
          </article>

          <article className="process-card">
            <span>02</span>
            <h3>Verify & Match</h3>
            <p>Reports are reviewed and suitable universities are identified.</p>
          </article>

          <article className="process-card">
            <span>03</span>
            <h3>Build & Support</h3>
            <p>Student teams develop solutions with mentor and industry support.</p>
          </article>

          <article className="process-card">
            <span>04</span>
            <h3>Track Results</h3>
            <p>Project milestones, testing and implementation are tracked.</p>
          </article>
        </div>
      </section>

      {/* Impact Section */}
      <section className="impact-section" id="impact">
        <div className="impact-content">
          <span className="section-label">OUR MISSION</span>
          <h2>Make Every Problem Count</h2>
          <p>
            SamadhanSetu aims to create a transparent bridge
            between people who face problems and teams capable
            of developing solutions.
          </p>

          <div className="impact-grid">
            <div className="impact-item">
              <h3>Report</h3>
              <p>Capture community challenges</p>
            </div>

            <div className="impact-item">
              <h3>Collaborate</h3>
              <p>Connect the right stakeholders</p>
            </div>

            <div className="impact-item">
              <h3>Resolve</h3>
              <p>Track solutions and outcomes</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <h2>Have an idea to make a difference?</h2>
        <p>
          Join a collaborative effort to solve real-world
          challenges.
        </p>

        <Link to="/signup" className="btn btn-primary">
          Join SamadhanSetu
        </Link>
      </section>
    </div>
  )
}

export default Home