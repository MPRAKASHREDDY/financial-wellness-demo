
import React from "react";

function Tooltip({ data, onClose }) {
  if (!data) return null;

  return (
    <div className="tooltip-box">
      <div className="tooltip-header">
        <h3>{data.title}</h3>
        <button
          onClick={onClose}
          className="tooltip-close"
          aria-label="Close tooltip"
        >
          ×
        </button>
      </div>

      {data.description ? (
        <p>{data.description}</p>
      ) : (
        <div className="tooltip-content">
          <div className="tooltip-section">
            <h4>Fair</h4>
            <p>{data.fair}</p>
          </div>

          <div className="tooltip-section">
            <h4>Good</h4>
            <p>{data.good}</p>
          </div>

          <div className="tooltip-section">
            <h4>Great</h4>
            <p>{data.great}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Tooltip;
