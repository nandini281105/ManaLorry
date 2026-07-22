import "./Drivers.css";
import { Link } from "react-router-dom";
import {
  FaUser,
  FaPhoneAlt,
  FaIdCard,
  FaSearch,
  FaEdit,
  FaTrash,
  FaUserPlus,
} from "react-icons/fa";

function Drivers() {
  return (
    <div className="drivers-page">

      {/* Header */}

      <div className="drivers-header">

        <div>
          <span className="page-tag">🚛 DRIVER MANAGEMENT</span>

          <h1>Manage Drivers</h1>

          <p>
            Add, edit and monitor all your drivers from one place.
          </p>
        </div>

        <Link to="/admin/add-driver" className="add-driver-btn">
          <FaUserPlus />
          <span>Add Driver</span>
        </Link>

      </div>

      {/* Search */}

      <div className="search-card">

        <div className="search-box">

          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search Driver..."
          />

        </div>

      </div>

      {/* Driver Table */}

      <div className="table-card">

        <table>

          <thead>

            <tr>

              <th>Driver</th>

              <th>Phone</th>

              <th>License</th>

              <th>Status</th>

              <th>Actions</th>

            </tr>

          </thead>

          <tbody>

            <tr>

              <td>

                <div className="driver-info">

                  <div className="driver-avatar">
                    S
                  </div>

                  <div>

                    <h4>Sathish</h4>

                    <small>ID : DR001</small>

                  </div>

                </div>

              </td>

              <td>

                <FaPhoneAlt className="table-icon" />

                9753743219

              </td>

              <td>

                <FaIdCard className="table-icon" />

                AP123456789

              </td>

              <td>

                <span className="status active">
                  Active
                </span>

              </td>

              <td>

                <button className="edit-btn">
                  <FaEdit />
                </button>

                <button className="delete-btn">
                  <FaTrash />
                </button>

              </td>

            </tr>

            <tr>

              <td>

                <div className="driver-info">

                  <div className="driver-avatar">
                    R
                  </div>

                  <div>

                    <h4>Ramesh</h4>

                    <small>ID : DR002</small>

                  </div>

                </div>

              </td>

              <td>

                <FaPhoneAlt className="table-icon" />

                9876543210

              </td>

              <td>

                <FaIdCard className="table-icon" />

                AP987654321

              </td>

              <td>

                <span className="status inactive">
                  Inactive
                </span>

              </td>

              <td>

                <button className="edit-btn">
                  <FaEdit />
                </button>

                <button className="delete-btn">
                  <FaTrash />
                </button>

              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Drivers;