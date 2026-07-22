import "./AddDriver.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

import {
  FaUser,
  FaPhoneAlt,
  FaIdCard,
  FaMapMarkerAlt,
  FaArrowLeft,
  FaSave,
} from "react-icons/fa";

function AddDriver() {
  const navigate = useNavigate();

  const [driver, setDriver] = useState({
    full_name: "",
    phone: "",
    license_number: "",
    address: "",
  });

  const handleChange = (e) => {
    setDriver({
      ...driver,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post(
        "/drivers/add-driver",
        driver
      );

      alert(response.data.message);

      navigate("/admin/drivers");

    } catch (err) {

      alert("Failed to add driver");

    }
  };

  return (
    <div className="add-driver-page">

      {/* Header */}

      <div className="add-driver-header">

        <div>

          <span className="header-tag">
            🚛 DRIVER MANAGEMENT
          </span>

          <h1>Add New Driver</h1>

          <p>
            Register a new driver into your fleet management system.
          </p>

        </div>

        <button
          className="back-btn"
          onClick={() => navigate("/admin/drivers")}
        >
          <FaArrowLeft />
          Back
        </button>

      </div>

      {/* Form */}

      <div className="driver-form-card">

        <form onSubmit={handleSubmit}>

          <div className="input-group">

            <label>
              <FaUser />
              Driver Name
            </label>

            <input
              type="text"
              name="full_name"
              value={driver.full_name}
              onChange={handleChange}
              placeholder="Enter driver name"
              required
            />

          </div>

          <div className="input-group">

            <label>
              <FaPhoneAlt />
              Phone Number
            </label>

            <input
              type="text"
              name="phone"
              value={driver.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              required
            />

          </div>

          <div className="input-group">

            <label>
              <FaIdCard />
              License Number
            </label>

            <input
              type="text"
              name="license_number"
              value={driver.license_number}
              onChange={handleChange}
              placeholder="Enter license number"
              required
            />

          </div>

          <div className="input-group">

            <label>
              <FaMapMarkerAlt />
              Address
            </label>

            <textarea
              rows="4"
              name="address"
              value={driver.address}
              onChange={handleChange}
              placeholder="Enter address"
            ></textarea>

          </div>

          <button
            type="submit"
            className="save-btn"
          >
            <FaSave />
            Save Driver
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddDriver;