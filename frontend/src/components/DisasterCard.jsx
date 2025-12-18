function DisasterCard({ event, onMouseEnter, onMouseLeave }) {
  const getTypeIcon = (type) => {
    switch (type.toLowerCase()) {
      case "earthquake":
        return "⛰️";
      case "typhoon":
        return "🌀";
      case "flood":
        return "🌊";
      default:
        return "⚠️";
    }
  };

  const getSeverity = (type, magnitude) => {
  if (type.toLowerCase() === "earthquake") {
    const mag = parseFloat(magnitude);
    if (isNaN(mag)) return { label: "Unknown", class: "secondary" };
    if (mag < 4) return { label: "Low", class: "success" };
    if (mag < 6) return { label: "Medium", class: "warning" };
    if (mag < 8) return { label: "High", class: "danger" };
    return { label: "Critical", class: "dark" };
  }

  switch (type.toLowerCase()) {
    case "typhoon":
      return { label: "High", class: "danger" };
    default:
      return { label: "Low", class: "secondary" };
  }
};

  const severity = getSeverity(event.type, event.magnitude);

  return (
    <div
      className="card shadow-sm h-100 cursor-pointer"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ cursor: "pointer" }}
    >
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <h5 className="card-title">
            {getTypeIcon(event.type)} {event.title}
          </h5>
          <span className={`badge bg-${severity.class}`}>
            {severity.label}
          </span>
        </div>

        <p className="card-text text-muted mb-1">
          {event.type} • {event.location}
        </p>

        <p className="card-text">
          🕒 {new Date(event.eventTime).toLocaleString()}
        </p>

        <small className="text-muted">
          Source: {event.source}
        </small>
      </div>
    </div>
  );
}

export default DisasterCard;
