import { Button, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaCalendarCheck,
  FaCapsules,
  FaChevronDown,
  FaFlask,
  FaHeartbeat,
  FaShieldAlt,
  FaUserMd,
  FaWheelchair
} from "react-icons/fa";
import doctorImage from "../../assets/doc1.jpg";
import "./Welcome.css";

const services = [
  {
    title: "Doctor appointments",
    description: "Find a doctor, explore profiles, and book a visit that works for you.",
    icon: FaUserMd,
    tone: "blue"
  },
  {
    title: "Laboratories",
    description: "Browse laboratories, book tests, and keep your reports together.",
    icon: FaFlask,
    tone: "purple"
  },
  {
    title: "Medical store",
    description: "Explore available medicines and conveniently place an order.",
    icon: FaCapsules,
    tone: "green"
  },
  {
    title: "Equipment rental",
    description: "Find medical equipment for your care and manage your bookings.",
    icon: FaWheelchair,
    tone: "orange"
  }
];

function Welcome() {
  return (
    <main className="welcome-page">
      <nav className="welcome-nav" aria-label="Main navigation">
        <Container fluid="xl" className="welcome-nav-inner">
          <Link to="/" className="welcome-brand" aria-label="HealthCare home">
            <span className="welcome-brand-icon"><FaHeartbeat /></span>
            <span>Health<span>Care</span></span>
          </Link>
          <div className="welcome-nav-links">
            <a href="#services">Our services</a>
            <Button as={Link} to="/login" variant="outline-primary" className="welcome-nav-login">
              Sign in
            </Button>
          </div>
        </Container>
      </nav>

      <section className="welcome-hero">
        <Container fluid="xl">
          <div className="welcome-hero-grid">
            <div className="welcome-copy">
              <div className="welcome-eyebrow">
                <FaShieldAlt />
                Care for every step of your journey
              </div>
              <h1>
                Better care.<br />
                <span>All in one place.</span>
              </h1>
              <p className="welcome-description">
                From finding a doctor to booking lab tests, ordering medicines,
                and renting medical equipment — make healthcare easier to manage.
              </p>
              <div className="welcome-actions">
                <Button as={Link} to="/userregister" className="welcome-primary-button">
                  Create your account <FaArrowRight />
                </Button>
                <a className="welcome-secondary-button" href="#services">
                  Explore services <FaChevronDown />
                </a>
              </div>
              <div className="welcome-trust-note">
                <span><FaCalendarCheck /></span>
                One account to coordinate your care
              </div>
            </div>

            <div className="welcome-visual">
              <div className="welcome-image-frame">
                <img src={doctorImage} alt="Doctor ready to help you with your care" />
              </div>
              <div className="welcome-image-shape" aria-hidden="true" />
              <div className="welcome-appointment-card">
                <span className="welcome-card-icon"><FaHeartbeat /></span>
                <span>
                  <small>Your care, connected</small>
                  <strong>Support at every step</strong>
                </span>
              </div>
              <div className="welcome-image-badge">
                <FaShieldAlt /> Simple. Convenient. Connected.
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="welcome-services" id="services">
        <Container fluid="xl">
          <div className="welcome-section-heading">
            <span className="welcome-section-kicker">Healthcare made convenient</span>
            <h2>Everything you need to care for your health</h2>
            <p>Access the services you need, all from one place.</p>
          </div>
          <div className="welcome-service-grid">
            {services.map(({ title, description, link, icon: Icon, tone }) => (
              <Link className="welcome-service-card" to={link} key={title}>
                <span className={`welcome-service-icon ${tone}`}><Icon /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="welcome-bottom-cta">
        <Container fluid="xl">
          <div className="welcome-bottom-cta-inner">
            <div>
              <span>Start with HealthCare</span>
              <h2>Your next step toward simpler care starts here.</h2>
            </div>
            <Button as={Link} to="/userregister" className="welcome-primary-button">
              Get started <FaArrowRight />
            </Button>
          </div>
        </Container>
      </section>

      <footer className="welcome-footer">
        <Container fluid="xl" className="welcome-footer-inner">
          <Link to="/" className="welcome-brand">
            <span className="welcome-brand-icon"><FaHeartbeat /></span>
            <span>Health<span>Care</span></span>
          </Link>
          <p>Care and convenience, connected.</p>
          <Link to="/login">Sign in <FaArrowRight /></Link>
        </Container>
      </footer>
    </main>
  );
}

export default Welcome;
