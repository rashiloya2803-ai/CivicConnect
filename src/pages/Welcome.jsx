
import { Link } from "react-router-dom";
import { ShieldCheck, MapPin, ArrowRight } from "lucide-react";
import "./Auth.css";

function Welcome() {
  return (
    <div className="auth-page">
      <section className="auth-left">
        <Link to="/" className="auth-brand">
          <ShieldCheck />
          CivicConnect
        </Link>

        <div className="auth-left-content">
          <h1>
            Your city.
            <br />
            Your voice.
            <br />
            <span>Your impact.</span>
          </h1>

          <p>
            Together, we can build a cleaner, safer, and
            better community. Report civic issues and
            help bring meaningful change to your city.
          </p>

          <div className="auth-feature">
            <strong>
              <MapPin size={18} /> Your community matters.
            </strong>
            <p>
              Every civic issue reported is a step toward
              a better city.
            </p>
          </div>
        </div>

        <div className="auth-left-footer">
          © 2026 CivicConnect. Built for the community.
        </div>
      </section>

      <section className="auth-right">
        <div className="auth-card">
          <div className="auth-card-top">
            <span>WELCOME TO CIVICCONNECT</span>
          </div>

          <h2>Make a difference.</h2>

          <p className="auth-subtitle">
            Connect with your community, report public
            issues, and track their progress.
          </p>

          <div className="auth-form">
            <Link
              to="/login"
              className="auth-submit"
              style={{
                textDecoration: "none",
                textAlign: "center",
                display: "block",
              }}
            >
              Login to your account <ArrowRight size={17} />
            </Link>

            <Link
              to="/register"
              className="auth-submit"
              style={{
                textDecoration: "none",
                textAlign: "center",
                display: "block",
                background: "white",
                color: "black",
                border: "1px solid black",
              }}
            >
              Create a new account <ArrowRight size={17} />
            </Link>
          </div>

          <p className="auth-switch">
            Your voice can make a difference in your city.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Welcome;
