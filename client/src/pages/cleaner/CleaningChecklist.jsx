import React, { useState } from "react";
import Checklist from "./Checklist";
import "./CleaningChecklist.css";

const items = [
  "Exterior Wash",
  "Interior Vacuum",
  "Window Cleaning",
  "Seat & Carpet Shampoo",
  "Disinfect High-touch Areas",
  "Check Fluid Levels",
  "Inspect Tire Pressure",
  "Report Damages",
];

const CleaningChecklist = () => {
  const [progress, setProgress] = useState(0);

  const handleProgress = (percent) => {
    setProgress(percent);
  };

  return (
    <div className="cleaning-checklist page-container">
      <h2 className="page-title">Vehicle Cleaning Checklist</h2>
      <Checklist items={items} onProgressChange={handleProgress} />
      <div className="progress-bar-wrapper">
        <div className="progress-label">Progress: {progress}%</div>
        <div className="progress">
          <div className="progress-filled" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
    </div>
  );
};

export default CleaningChecklist;
