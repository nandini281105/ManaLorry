import React from "react";
import { FaUpload } from "react-icons/fa";
import "./UploadPlaceholder.css";

const UploadPlaceholder = ({ label = "Drag & drop files here or click to upload" }) => (
  <div className="upload-placeholder d-flex flex-column align-items-center justify-content-center">
    <FaUpload size={36} className="mb-2 text-primary" />
    <p className="mb-0">{label}</p>
  </div>
);

export default UploadPlaceholder;
