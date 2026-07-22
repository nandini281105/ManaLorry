import React, { useState } from "react";
import { FaBell, FaEnvelopeOpen, FaEnvelope } from "react-icons/fa";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import "./Notifications.css";

const initialNotifications = [
  { id: 1, type: "Trip Assigned", message: "New trip TRP-1023 assigned", read: false },
  { id: 2, type: "Cleaning Reminder", message: "Vehicle cleaning due today", read: false },
  { id: 3, type: "Maintenance Reminder", message: "Oil change due in 200 km", read: true },
  { id: 4, type: "Driver Message", message: "Please confirm loading time", read: false },
];

const Notifications = () => {
  const [list, setList] = useState(initialNotifications);
  const [search, setSearch] = useState("");

  const toggleRead = (id) => {
    setList(
      list.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const filtered = list.filter((n) =>
    n.message.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="cleaner-notifications d-flex">
      <Sidebar />
      <div className="flex-grow-1 p-4">
        <Navbar title="Notifications" />
        <div className="d-flex justify-content-between mb-3">
          <input
            type="text"
            className="form-control w-50"
            placeholder="Search notifications..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <ul className="list-group">
          {filtered.map((n) => (
            <li
              key={n.id}
              className={`list-group-item d-flex justify-content-between align-items-center ${
                n.read ? "" : "list-group-item-primary"
              }`}
            >
              <div>
                <FaBell className="me-2" />
                <strong>{n.type}:</strong> {n.message}
              </div>
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => toggleRead(n.id)}
              >
                {n.read ? <FaEnvelope /> : <FaEnvelopeOpen />}
                {n.read ? " Mark Unread" : " Mark Read"}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Notifications;
