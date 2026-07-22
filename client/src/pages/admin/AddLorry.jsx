import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

import {
  FaTruck,
  FaArrowLeft,
  FaBuilding,
  FaWeightHanging,
  FaUser,
  FaPhone,
  FaFileAlt,
  FaCar,
} from "react-icons/fa";

import "./AddLorry.css";

function AddLorry() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    vehicleNo: "",
    model: "",
    company: "",
    capacity: "",
    owner: "",
    mobile: "",
    insurance: "",
    rcNumber: "",
    status: "Available",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await api.post("/lorries", formData);

      alert("Lorry Added Successfully");

      navigate("/admin/lorries");

    } catch (err) {

      console.log(err);

      alert("Error adding lorry");

    }

  };

  return (

    <div className="add-lorry-page">

      {/* Header */}

      <div className="hero-section">

        <div>

          <span className="hero-tag">
            🚚 LORRY MANAGEMENT
          </span>

          <h1>Add New Lorry</h1>

          <p>
            Register a new lorry into your fleet management system.
          </p>

        </div>

        <button
          className="back-btn"
          onClick={() => navigate("/admin/lorries")}
        >
          <FaArrowLeft />
          Back
        </button>

      </div>

      {/* Form */}

      <div className="form-card">

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label><FaTruck /> Vehicle Number</label>

            <input
              type="text"
              name="vehicleNo"
              placeholder="Enter Vehicle Number"
              value={formData.vehicleNo}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label><FaTruck /> Model</label>

            <input
              type="text"
              name="model"
              placeholder="Enter Model"
              value={formData.model}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label><FaBuilding /> Company</label>

            <input
              type="text"
              name="company"
              placeholder="Enter Company"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label><FaWeightHanging /> Capacity</label>

            <input
              type="text"
              name="capacity"
              placeholder="Enter Capacity"
              value={formData.capacity}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label><FaUser /> Owner</label>

            <input
              type="text"
              name="owner"
              placeholder="Enter Owner Name"
              value={formData.owner}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label><FaPhone /> Mobile Number</label>

            <input
              type="text"
              name="mobile"
              placeholder="Enter Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label><FaFileAlt /> Insurance Number</label>

            <input
              type="text"
              name="insurance"
              placeholder="Enter Insurance Number"
              value={formData.insurance}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label><FaCar /> RC Number</label>

            <input
              type="text"
              name="rcNumber"
              placeholder="Enter RC Number"
              value={formData.rcNumber}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Status</label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option>Available</option>
              <option>Running</option>
              <option>Maintenance</option>
            </select>
          </div>

          <button className="submit-btn">
            Add Lorry
          </button>

        </form>

      </div>

    </div>

  );

}

export default AddLorry;