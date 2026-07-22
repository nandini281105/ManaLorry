import React, { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import DataTable from "./DataTable";
import "./AssignedTrips.css";

const AssignedTrips = () => {
  const columns = [
    { Header: "Trip ID", accessor: "id" },
    { Header: "Vehicle", accessor: "vehicle" },
    { Header: "Driver", accessor: "driver" },
    { Header: "Source", accessor: "source" },
    { Header: "Destination", accessor: "dest" },
    { Header: "Status", accessor: "status" },
    { Header: "Date", accessor: "date" },
  ];

  const dummyData = [
    {
      id: "TRP-1023",
      vehicle: "MH-12-AB-1234",
      driver: "Rohan Sharma",
      source: "Bangalore",
      dest: "Hyderabad",
      status: "Pending",
      date: "2026-07-20",
    },
    // add more rows as needed
  ];

  const handleView = (row) => {
    window.location.href = `/cleaner/trip-details/${row.id}`;
  };

  return (
    <div className="cleaner-assigned-trips d-flex">
      <Sidebar />
      <div className="flex-grow-1 p-4">
        <Navbar title="Assigned Trips" />
        <h4 className="mb-4">All Assigned Trips</h4>
        <DataTable columns={columns} data={dummyData} onActionClick={handleView} />
      </div>
    </div>
  );
};

export default AssignedTrips;
