// TripHistory.jsx
// Driver Trip History page – Mana Lorry
// -----------------------------------------------------
// This component follows the premium driver‑dashboard UI theme:
//   • Blue gradient header
//   • White cards with rounded corners and soft shadows
//   • Responsive Bootstrap grid layout
//   • Placeholder static data (future Axios/i18next integration)
// -----------------------------------------------------
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiCheckCircle, FiTrendingUp, FiXCircle, FiMapPin, FiDollarSign, FiClock } from "react-icons/fi";
import { BsArrowLeft, BsSearch, BsDownload, BsPrinter } from "react-icons/bs";
import "../../styles/driver-theme.css"; // shared theme
import "./TripHistory.css"; // page‑specific stylesheet

const placeholderTrips = [
  {
    id: "TRIP001",
    date: "2023-08-01",
    vehicle: "AP09AB1234",
    source: "Hyderabad",
    destination: "Vijayawada",
    customer: "Acme Ltd.",
    goods: "Electronics",
    distance: 350,
    status: "Completed",
    hours: 5.2,
  },
  {
    id: "TRIP002",
    date: "2023-08-03",
    vehicle: "AP09CD5678",
    source: "Chennai",
    destination: "Bangalore",
    customer: "Beta Corp",
    goods: "Pharma",
    distance: 290,
    status: "Running",
    hours: 4.8,
  },
  {
    id: "TRIP003",
    date: "2023-08-04",
    vehicle: "AP09EF9012",
    source: "Delhi",
    destination: "Jaipur",
    customer: "Gamma LLC",
    goods: "Textiles",
    distance: 260,
    status: "Cancelled",
    hours: 0,
  },
];

const summaryData = {
  completed: placeholderTrips.filter(t => t.status === "Completed").length,
  ongoing: placeholderTrips.filter(t => t.status === "Running").length,
  cancelled: placeholderTrips.filter(t => t.status === "Cancelled").length,
  totalDistance: placeholderTrips.reduce((sum, t) => sum + t.distance, 0),
  totalEarnings: 0, // future API
  totalHours: placeholderTrips.reduce((sum, t) => sum + t.hours, 0),
};

const TripHistory = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState({ id: "", vehicle: "", customer: "" });
  const [filters, setFilters] = useState({ status: "" });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    // Placeholder for future data fetch via Axios
  }, []);

  const handleBack = () => navigate(-1);

  const handleSearchChange = e => {
    const { name, value } = e.target;
    setSearch(prev => ({ ...prev, [name]: value }));
  };

  const handleFilterChange = e => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => {
    setSearch({ id: "", vehicle: "", customer: "" });
    setFilters({ status: "" });
    setCurrentPage(1);
  };

  const filteredTrips = placeholderTrips.filter(t => {
    const matchesId = search.id ? t.id.toLowerCase().includes(search.id.toLowerCase()) : true;
    const matchesVehicle = search.vehicle ? t.vehicle.toLowerCase().includes(search.vehicle.toLowerCase()) : true;
    const matchesCustomer = search.customer ? t.customer.toLowerCase().includes(search.customer.toLowerCase()) : true;
    const matchesStatus = filters.status ? t.status === filters.status : true;
    return matchesId && matchesVehicle && matchesCustomer && matchesStatus;
  });

  const totalPages = Math.ceil(filteredTrips.length / itemsPerPage) || 1;
  const paginatedTrips = filteredTrips.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const goToPage = page => {
    if (page < 1) page = 1;
    if (page > totalPages) page = totalPages;
    setCurrentPage(page);
  };

  return (
    <div className="page-container trip-history-page">
      {/* Hero Section */}
      <section className="trip-history-header py-4">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <div>
            <h1 className="page-title"><span role="img" aria-label="trip">📜</span> Trip History</h1>
            <p className="subtitle">View all your completed, ongoing, cancelled and previous trips in one place.</p>
          </div>
          <button className="btn btn-outline-light" onClick={handleBack}>
            <BsArrowLeft className="me-1" /> Back
          </button>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="summary-cards py-3">
        <div className="container">
          <div className="row g-3">
            <div className="col-sm-6 col-md-4 col-lg-2">
              <div className="summary-card text-center">
                <FiCheckCircle className="card-icon" />
                <h6 className="card-title">Completed Trips</h6>
                <p className="card-value">{summaryData.completed}</p>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-2">
              <div className="summary-card text-center">
                <FiTrendingUp className="card-icon" />
                <h6 className="card-title">Ongoing Trips</h6>
                <p className="card-value">{summaryData.ongoing}</p>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-2">
              <div className="summary-card text-center">
                <FiXCircle className="card-icon" />
                <h6 className="card-title">Cancelled Trips</h6>
                <p className="card-value">{summaryData.cancelled}</p>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-2">
              <div className="summary-card text-center">
                <FiMapPin className="card-icon" />
                <h6 className="card-title">Total Distance (km)</h6>
                <p className="card-value">{summaryData.totalDistance}</p>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-2">
              <div className="summary-card text-center">
                <FiDollarSign className="card-icon" />
                <h6 className="card-title">Total Earnings</h6>
                <p className="card-value">${summaryData.totalEarnings}</p>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 col-lg-2">
              <div className="summary-card text-center">
                <FiClock className="card-icon" />
                <h6 className="card-title">Driving Hours</h6>
                <p className="card-value">{summaryData.totalHours.toFixed(1)}h</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="search-filter py-3 bg-light">
        <div className="container">
          <form className="row g-3 align-items-end">
            <div className="col-md-3">
              <label className="form-label">Trip ID</label>
              <input type="text" className="form-control" name="id" value={search.id} onChange={handleSearchChange} placeholder="TRIP001" />
            </div>
            <div className="col-md-3">
              <label className="form-label">Vehicle Number</label>
              <input type="text" className="form-control" name="vehicle" value={search.vehicle} onChange={handleSearchChange} placeholder="AP09AB1234" />
            </div>
            <div className="col-md-3">
              <label className="form-label">Customer Name</label>
              <input type="text" className="form-control" name="customer" value={search.customer} onChange={handleSearchChange} placeholder="Acme Ltd." />
            </div>
            <div className="col-md-2">
              <label className="form-label">Trip Status</label>
              <select className="form-select" name="status" value={filters.status} onChange={handleFilterChange}>
                <option value="">All</option>
                <option value="Completed">Completed</option>
                <option value="Running">Running</option>
                <option value="Cancelled">Cancelled</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
            <div className="col-md-1">
              <button type="button" className="btn btn-primary" onClick={() => setCurrentPage(1)}>
                <BsSearch />
              </button>
            </div>
            <div className="col-md-1">
              <button type="button" className="btn btn-outline-secondary" onClick={resetFilters}>Reset</button>
            </div>
          </form>
        </div>
      </section>

      {/* Trip History Table */}
      <section className="trip-table py-4">
        <div className="container">
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Trip ID</th>
                  <th>Trip Date</th>
                  <th>Vehicle No.</th>
                  <th>Source</th>
                  <th>Destination</th>
                  <th>Customer</th>
                  <th>Goods Type</th>
                  <th>Distance (km)</th>
                  <th>Status</th>
                  <th>Total Hours</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {paginatedTrips.map(trip => (
                  <tr key={trip.id} className={trip.status === "Completed" ? "border-start border-3 border-success" : ""}>
                    <td>{trip.id}</td>
                    <td>{trip.date}</td>
                    <td>{trip.vehicle}</td>
                    <td>{trip.source}</td>
                    <td>{trip.destination}</td>
                    <td>{trip.customer}</td>
                    <td>{trip.goods}</td>
                    <td>{trip.distance}</td>
                    <td>
                      <span className={
                        "badge " +
                        (trip.status === "Completed"
                          ? "bg-success"
                          : trip.status === "Running"
                          ? "bg-primary"
                          : trip.status === "Pending"
                          ? "bg-warning text-dark"
                          : "bg-danger")
                      }>{trip.status}</span>
                    </td>
                    <td>{trip.hours ? `${trip.hours}h` : "-"}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary" onClick={() => navigate(`/driver/trip-details/${trip.id}`)}>
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <nav aria-label="Trip history pagination">
            <ul className="pagination justify-content-center">
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => goToPage(currentPage - 1)}>Previous</button>
              </li>
              {[...Array(totalPages)].map((_, i) => (
                <li key={i} className={`page-item ${currentPage === i + 1 ? "active" : ""}`}>
                  <button className="page-link" onClick={() => goToPage(i + 1)}>{i + 1}</button>
                </li>
              ))}
              <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                <button className="page-link" onClick={() => goToPage(currentPage + 1)}>Next</button>
              </li>
            </ul>
          </nav>
        </div>
      </section>

      {/* Trip Statistics */}
      <section className="trip-stats py-4 bg-light">
        <div className="container">
          <div className="row g-3">
            {[{ title: "Monthly Trips", icon: <FiTrendingUp />, value: "12" },
               { title: "Monthly Distance", icon: <FiMapPin />, value: "4,200 km" },
               { title: "Fuel Usage", icon: <FiClock />, value: "180 L" },
               { title: "Avg Trip Time", icon: <FiClock />, value: "4.5 h" }].map((stat, idx) => (
              <div key={idx} className="col-md-3 col-sm-6">
                <div className="stat-card p-3 text-center bg-white rounded shadow-sm">
                  <div className="stat-icon mb-2" style={{ fontSize: "1.5rem", color: "var(--primary-color)" }}>{stat.icon}</div>
                  <h6 className="stat-title mb-1">{stat.title}</h6>
                  <p className="stat-value mb-0 fw-bold">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Trips Timeline */}
      <section className="recent-timeline py-4">
        <div className="container">
          <h5 className="mb-4">Recent Trips</h5>
          <ul className="timeline list-unstyled">
            {placeholderTrips.slice(0, 5).map((trip, i) => (
              <li key={i} className="timeline-item d-flex">
                <div className="timeline-icon me-3"><FiCheckCircle className="text-success" /></div>
                <div>
                  <strong>{trip.vehicle}</strong> – {trip.source} → {trip.destination}<br />
                  <small className="text-muted">{trip.status} – {trip.date}</small>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Achievements */}
      <section className="achievements py-4 bg-light">
        <div className="container">
          <h5 className="mb-4">Achievements</h5>
          <div className="row g-3">
            {[{ icon: "🏅", label: "100 Trips Completed" },
               { icon: "🚛", label: "50,000 KM Driven" },
               { icon: "⭐", label: "Safe Driver" },
               { icon: "⛽", label: "Fuel Efficient Driver" },
               { icon: "🎯", label: "On‑Time Delivery" }].map((ach, i) => (
              <div key={i} className="col-md-4 col-sm-6">
                <div className="badge-card p-3 bg-white rounded shadow-sm d-flex align-items-center">
                  <span className="me-2" style={{ fontSize: "1.5rem" }}>{ach.icon}</span>
                  <span>{ach.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Export Options */}
      <section className="export-options py-4">
        <div className="container text-center">
          <button className="btn btn-outline-primary me-2"><BsDownload className="me-1" /> Download PDF</button>
          <button className="btn btn-outline-success me-2"><BsDownload className="me-1" /> Download Excel</button>
          <button className="btn btn-outline-secondary"><BsPrinter className="me-1" /> Print History</button>
        </div>
      </section>
    </div>
  );
};

export default TripHistory;
