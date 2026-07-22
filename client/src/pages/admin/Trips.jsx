import "./Trips.css";
import { Link } from "react-router-dom";
import {
  FaRoute,
  FaSearch,
  FaPlus,
  FaEye,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

function Trips() {

  const trips = [
    {
      id: "TR001",
      driver: "Sathish",
      lorry: "AP09AB1234",
      from: "Hyderabad",
      to: "Chennai",
      status: "Completed",
    },
    {
      id: "TR002",
      driver: "Ramesh",
      lorry: "AP39CD5678",
      from: "Bangalore",
      to: "Kadapa",
      status: "Running",
    },
    {
      id: "TR003",
      driver: "Mahesh",
      lorry: "TS08EF9876",
      from: "Vizag",
      to: "Vijayawada",
      status: "Pending",
    },
    {
      id: "TR004",
      driver: "Raju",
      lorry: "AP16GH4321",
      from: "Tirupati",
      to: "Nellore",
      status: "Completed",
    },
  ];

  return (
    <div className="trips-page">

      {/* Header */}

      <div className="trip-header">

        <div>
          <h1>Trips Management</h1>
          <p>Manage all transportation trips.</p>
        </div>

        <Link to="/admin/add-trip" className="add-trip-btn">
          <FaPlus />
          Add Trip
        </Link>

      </div>

      {/* Search */}

      <div className="search-box">

        <FaSearch />

        <input
          type="text"
          placeholder="Search Trips..."
        />

      </div>

      {/* Table */}

      <div className="trip-table">

        <table>

          <thead>

            <tr>

              <th>Trip ID</th>

              <th>Driver</th>

              <th>Lorry</th>

              <th>Route</th>

              <th>Status</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {trips.map((trip) => (

              <tr key={trip.id}>

                <td>{trip.id}</td>

                <td>{trip.driver}</td>

                <td>{trip.lorry}</td>

                <td>
                  {trip.from} → {trip.to}
                </td>

                <td>
                  <span className={trip.status.toLowerCase()}>
                    {trip.status}
                  </span>
                </td>

                <td>

                  <button className="view">
                    <FaEye />
                  </button>

                  <button className="edit">
                    <FaEdit />
                  </button>

                  <button className="delete">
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

export default Trips;