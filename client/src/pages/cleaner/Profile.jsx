import React from "react";
import { FaEdit } from "react-icons/fa";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import "./Profile.css";

const Profile = () => {
  const cleaner = {
    photo: "/images/cleaner-placeholder.jpg",
    name: "Anita Patel",
    phone: "+91 98765 43210",
    email: "anita.patel@example.com",
    address: "123, MG Road, Bangalore",
    employeeId: "CL-0045",
    bloodGroup: "B+",
    emergencyContact: "Rohit Patel – 98765 43211",
    experience: "3 years",
  };

  const handleEdit = () => alert("Edit profile – future form");

  return (
    <div className="cleaner-profile d-flex">
      <Sidebar />
      <div className="flex-grow-1 p-4">
        <Navbar title="My Profile" />
        <div className="card shadow-sm p-4">
          <div className="row align-items-center">
            <div className="col-md-3 text-center">
              <img src={cleaner.photo} alt="Cleaner" className="profile-img rounded-circle mb-3" />
            </div>
            <div className="col-md-9">
              <h4>{cleaner.name}</h4>
              <p><strong>Employee ID:</strong> {cleaner.employeeId}</p>
              <p><strong>Phone:</strong> {cleaner.phone}</p>
              <p><strong>Email:</strong> {cleaner.email}</p>
              <p><strong>Address:</strong> {cleaner.address}</p>
              <p><strong>Blood Group:</strong> {cleaner.bloodGroup}</p>
              <p><strong>Emergency Contact:</strong> {cleaner.emergencyContact}</p>
              <p><strong>Experience:</strong> {cleaner.experience}</p>
              <button className="btn btn-primary mt-3" onClick={handleEdit}>
                <FaEdit className="me-2" />
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
