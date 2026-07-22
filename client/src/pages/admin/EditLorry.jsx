import "./Lorries.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function EditLorry() {
  const navigate = useNavigate();

  const [lorries, setLorries] = useState([]);

  const loadLorries = async () => {
    try {
      const res = await api.get("/lorries");
      setLorries(res.data);
    } catch (err) {
      console.log("Error loading lorries:", err);
    }
  };

  useEffect(() => {
    loadLorries();
  }, []);




  const deleteLorry = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this lorry?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/lorries/${id}`);
      alert("Lorry Deleted Successfully");
      loadLorries();
    } catch (err) {
      console.log(err);
      alert("Error deleting lorry");
    }
  };

  return (
    <div className="lorries-page">

      <div className="page-header">
        <h2>🚚 Lorry Management</h2>

        <button
          className="add-btn"
          onClick={() => navigate("/admin/add-lorry")}
        >
          + Add New Lorry
        </button>
      </div>

      <table className="lorry-table">
        <thead>
          <tr>
            <th>Vehicle No</th>
            <th>Model</th>
            <th>Capacity</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {lorries.length > 0 ? (
            lorries.map((lorry) => (
              <tr key={lorry.id}>
                <td>{lorry.vehicleNo}</td>
                <td>{lorry.model}</td>
                <td>{lorry.capacity}</td>
                <td>{lorry.status}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() =>
                      navigate(`/admin/edit-lorry/${lorry.id}`)
                    }
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteLorry(lorry.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No Lorries Found
              </td>
            </tr>
          )}

        </tbody>
      </table>

    </div>
  );
}
export default EditLorry;