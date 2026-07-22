import React, { useState } from "react";
import "./Checklist.css";

const Checklist = ({ items, onProgressChange }) => {
  const [checked, setChecked] = useState(
    items.map(() => false)
  );

  const toggle = (idx) => {
    const newChecked = [...checked];
    newChecked[idx] = !newChecked[idx];
    setChecked(newChecked);
    if (onProgressChange) {
      const percent = Math.round((newChecked.filter(Boolean).length / items.length) * 100);
      onProgressChange(percent);
    }
  };

  return (
    <div className="checklist">
      {items.map((it, i) => (
        <div key={i} className="form-check mb-2">
          <input
            className="form-check-input"
            type="checkbox"
            id={`check-${i}`}
            checked={checked[i]}
            onChange={() => toggle(i)}
          />
          <label className="form-check-label" htmlFor={`check-${i}`}>
            {it}
          </label>
        </div>
      ))}
    </div>
  );
};

export default Checklist;
