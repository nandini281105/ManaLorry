import "./AddTrip.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaRoute, FaSave, FaArrowLeft } from "react-icons/fa";

function AddTrip() {

  const navigate = useNavigate();

  const [trip, setTrip] = useState({
    tripId: "",
    driver: "",
    lorry: "",
    source: "",
    destination: "",
    startDate: "",
    endDate: "",
    status: "Pending",
  });

  const handleChange = (e) => {
    setTrip({
      ...trip,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Trip Added Successfully!");

    navigate("/admin/trips");
  };

  return (
    <div className="add-trip-page">

      <div className="page-header">

        <button
          className="back-btn"
          onClick={() => navigate("/admin/trips")}
        >
          <FaArrowLeft />
          Back
        </button>

        <h1>
          <FaRoute />
          Add New Trip
        </h1>

      </div>

      <form className="trip-form" onSubmit={handleSubmit}>

        <div className="form-grid">

          <div className="form-group">
            <label>Trip ID</label>
            <input
              type="text"
              name="tripId"
              value={trip.tripId}
              onChange={handleChange}
              placeholder="TR005"
              required
            />
          </div>

          <div className="form-group">
            <label>Driver</label>
            <select
              name="driver"
              value={trip.driver}
              onChange={handleChange}
              required
            >
              <option value="">Select Driver</option>
              <option>Sathish</option>
              <option>Ramesh</option>
              <option>Mahesh</option>
              <option>Raju</option>
            </select>
          </div>

          <div className="form-group">
            <label>Lorry</label>
            <select
              name="lorry"
              value={trip.lorry}
              onChange={handleChange}
              required
            >
              <option value="">Select Lorry</option>
              <option>AP09AB1234</option>
              <option>TS08EF9876</option>
              <option>AP39CD5678</option>
            </select>
          </div>

          <div className="form-group">
            <label>Source</label>
            <input
              type="text"
              name="source"
              value={trip.source}
              onChange={handleChange}
              placeholder="Hyderabad"
              required
            />
          </div>

          <div className="form-group">
            <label>Destination</label>
            <input
              type="text"
              name="destination"
              value={trip.destination}
              onChange={handleChange}
              placeholder="Chennai"
              required
            />
          </div>

          <div className="form-group">
            <label>Start Date</label>
            <input
              type="date"
              name="startDate"
              value={trip.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>End Date</label>
            <input
              type="date"
              name="endDate"
              value={trip.endDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Status</label>
            <select
              name="status"
              value={trip.status}
              onChange={handleChange}
            >
              <option>Pending</option>
              <option>Running</option>
              <option>Completed</option>
            </select>
          </div>

        </div>

        <div className="button-group">

          <button type="submit" className="save-btn">
            <FaSave />
            Save Trip
          </button>

        </div>

      </form>

    </div>
  );
}

export default AddTrip;