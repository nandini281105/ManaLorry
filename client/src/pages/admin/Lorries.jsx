import "./Lorries.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

import {
  FaTruck,
  FaSearch,
  FaEdit,
  FaTrash,
  FaPlus,
} from "react-icons/fa";

function Lorries() {

  const navigate = useNavigate();

  const [lorries, setLorries] = useState([]);
  const [search, setSearch] = useState("");

  const loadLorries = async () => {
    try {
      const res = await api.get("/lorries");
      setLorries(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadLorries();
  }, []);


  const deleteLorry = async (id) => {

    if (!window.confirm("Delete this lorry?")) return;

    try {

      await api.delete(`/lorries/${id}`);

      loadLorries();

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <div className="lorries-page">

      {/* Hero */}

      <div className="hero-section">

        <div>

          <span className="hero-tag">
            🚚 LORRY MANAGEMENT
          </span>

          <h1>Manage Lorries</h1>

          <p>
            Add, edit and monitor all your lorries from one place.
          </p>

        </div>

        <button
          className="add-btn"
          onClick={() => navigate("/admin/add-lorry")}
        >
          <FaPlus />
          Add Lorry
        </button>

      </div>

      {/* Search */}

      <div className="search-box">

        <FaSearch className="search-icon" />

        <input
          type="text"
          placeholder="Search Vehicle Number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      {/* Table */}

      <div className="table-card">

        <table className="lorry-table">

          <thead>

            <tr>

              <th>Vehicle</th>

              <th>Model</th>

              <th>Capacity</th>

              <th>Status</th>

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            {lorries
              .filter((lorry) =>
                lorry.vehicle_no
                  ?.toLowerCase()
                  .includes(search.toLowerCase())
              )
              .map((lorry) => (

                <tr key={lorry.id}>

                  <td>

                    <div className="vehicle-info">

                      <div className="vehicle-icon">

                        <FaTruck />

                      </div>

                      <div>

                        <h4>{lorry.vehicle_no}</h4>

                        <span>ID : LR{lorry.id}</span>

                      </div>

                    </div>

                  </td>

                  <td>{lorry.model}</td>

                  <td>{lorry.capacity}</td>

                  <td>

                    <span
                      className={`status ${lorry.status.toLowerCase()}`}
                    >
                      {lorry.status}
                    </span>

                  </td>

                  <td>

                    <button
                      className="edit-btn"
                      onClick={() =>
                        navigate(`/admin/edit-lorry/${lorry.id}`)
                      }
                    >
                      <FaEdit />
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => deleteLorry(lorry.id)}
                    >
                      <FaTrash />
                    </button>

                  </td>

                </tr>

              ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default Lorries;