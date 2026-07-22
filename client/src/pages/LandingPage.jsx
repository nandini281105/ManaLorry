import { useNavigate } from "react-router-dom";
import "./LandingPage.css";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing">

      {/* Navbar */}

      <nav className="navbar">

        <div className="logo">

          <span className="truck">🚚</span>

          <span className="mana">MANA</span>

          <span className="lorry">LORRY</span>

        </div>

        <div className="language">

          <button>🌐 English</button>

          <button>తెలుగు</button>

        </div>

      </nav>

      {/* Hero */}

      <div className="hero container">

        <div className="left">

          <h1>

            MANA
            <br />
            <span>LORRY</span>

          </h1>

          <h3>
            Fleet & Logistics Management System
          </h3>

          <div className="yellow-line"></div>

          <p>
            A smart solution to manage your fleet,
            drivers, trips, fuel, deliveries and reports
            efficiently from one place.
          </p>

          <div className="points">

            <span>⚡ SMART</span>

            <span>⏱ FAST</span>

            <span>🛡 SECURE</span>

            <span>👍 RELIABLE</span>

          </div>

        </div>

        <div className="right">

          <img
            src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=900"
            alt="Truck"
          />

        </div>

      </div>

      {/* Feature Cards */}

      <div className="feature-section container">

        <div className="feature">

          <div className="icon">👤</div>

          <h5>Drivers</h5>

          <p>Manage driver details easily</p>

        </div>

        <div className="feature">

          <div className="icon">🚛</div>

          <h5>Lorries</h5>

          <p>Fleet Management</p>

        </div>

        <div className="feature">

          <div className="icon">📦</div>

          <h5>Deliveries</h5>

          <p>Track deliveries</p>

        </div>

        <div className="feature">

          <div className="icon">⛽</div>

          <h5>Fuel</h5>

          <p>Fuel Records</p>

        </div>

        <div className="feature">

          <div className="icon">📍</div>

          <h5>Trips</h5>

          <p>Trip Tracking</p>

        </div>

        <div className="feature">

          <div className="icon">📊</div>

          <h5>Reports</h5>

          <p>Business Reports</p>

        </div>

      </div>

      {/* Button */}

      <div className="start">

        <button onClick={() => navigate("/login")}>
          GET STARTED →
        </button>

      </div>

      {/* Footer */}

      <div className="footer">

        <p>
          🛡 Your Fleet, Our Responsibility
        </p>

      </div>

    </div>
  );
}

export default LandingPage;