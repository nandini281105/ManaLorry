import React from "react";
import "./Timeline.css";

const Timeline = ({ events }) => (
  <ul className="timeline list-unstyled">
    {events.map((ev, i) => (
      <li key={i} className="timeline-item mb-3">
        <div className="timeline-content">
          <small className="text-muted">{ev.time}</small>
          <p className="mb-0">{ev.text}</p>
        </div>
      </li>
    ))}
  </ul>
);

export default Timeline;
