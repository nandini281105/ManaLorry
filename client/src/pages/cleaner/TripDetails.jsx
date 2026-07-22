import React from "react";
import { FaPhoneAlt, FaFlag, FaExclamationTriangle } from "react-icons/fa";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Timeline from "./Timeline";
import "./TripDetails.css";

const TripDetails = ({ match }) => {
  // In a real app, fetch data using match.params.id
  const trip = {
    id: "TRP-1023",
    bookingId: "BK-5544",
    customer: "ABC Logistics",
    goods: "Electronics",
    weight: "5 Tons",
    driver: "Rohan Sharma",
    vehicle: "MH-12-AB-1234",
    cleaner: "Anita Patel",
    pickup: "Bangalore Depot",
    destination: "Hyderabad Warehouse",
    status: "In Transit",
    notes: "Handle with care",
    timeline: [
      { time: "09:30 AM", text: "Trip started" },
      { time: "12:00 PM", text: "Loading completed" },
      { time: "02:45 PM", text: "Arrived at destination" },
    ],
  };

  const handleCallDriver = () => alert("Calling driver…");
  const handleReportIssue = () => alert("Reporting issue…");

  return (
    <div className="cleaner-trip-details d-flex">
      <Sidebar />
      <div className="flex-grow-1 p-4">
        <Navbar title="Trip Details" />
        <div className="card shadow-sm p-4 mb-4">
          <h5 className="mb-3">Trip #{trip.id}</h5>
          <div className="row">
            <div className="col-md-6"><strong>Booking ID:</strong> {trip.bookingId}</div>
            <div className="col-md-6"><strong>Customer:</strong> {trip.customer}</div>
            <div className="col-md-6"><strong>Goods:</strong> {trip.goods}</div>
            <div className="col-md-6"><strong>Weight:</strong> {trip.weight}</div>
            <div className="col-md-6"><strong>Driver:</strong> {trip.driver}</div>
            <div className="col-md-6"><strong>Vehicle:</strong> {trip.vehicle}</div>
            <div className="col-md-6"><strong>Cleaner:</strong> {trip.cleaner}</div>
            <div className="col-md-6"><strong>Pickup:</strong> {trip.pickup}</div>
            <div className="col-md-6"><strong>Destination:</strong> {trip.destination}</div>
            <div className="col-md-12"><strong>Status:</strong> {trip.status}</div>
            <div className="col-md-12"><strong>Notes:</strong> {trip.notes}</div>
          </div>
          <div className="mt-3 d-flex gap-2">
            <button className="btn btn-success" onClick={handleCallDriver}>
              <FaPhoneAlt className="me-1" /> Call Driver
            </button>
            <button className="btn btn-danger" onClick={handleReportIssue}>
              <FaExclamationTriangle className="me-1" /> Report Issue
            </button>
          </div>
        </div>

        {/* Google Maps placeholder */}
        <div className="map-placeholder bg-light rounded mb-4" style={{height: "300px"}}>
          <p className="text-center pt-5">Google Maps placeholder</p>
        </div>

        {/* Timeline */}
        <section className="card p-3 shadow-sm">
          <h5 className="mb-3">Trip Timeline</h5>
          <Timeline events={trip.timeline} />
        </section>
      </div>
    </div>
  );
};

export default TripDetails;
