import { useEffect, useState } from "react";
import DisasterCard from "./components/DisasterCard";

function App() {
  const [disasters, setDisasters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selectedDisaster, setSelectedDisaster] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 18;
  const [minMagnitude, setMinMagnitude] = useState("");
  const [maxMagnitude, setMaxMagnitude] = useState("");

  useEffect(() => {
    fetch("http://localhost:8081/api/disasters")
      .then((res) => res.json())
      .then((data) => {
        setDisasters(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter, search, minMagnitude]);

  const filteredDisasters = disasters
    .filter((event) => (filter === "ALL" ? true : event.type.toUpperCase() === filter))
    .filter((event) => {
      const query = search.toLowerCase();
      return (
        event.title.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query) ||
        event.type.toLowerCase().includes(query)
      );
    })
    .filter((event) => {
      if (event.type.toUpperCase() !== "EARTHQUAKE") return true;

      const eventMag = parseFloat(event.magnitude);
      const minMag = parseFloat(minMagnitude);
      const maxMag = parseFloat(maxMagnitude);

      if (isNaN(eventMag)) return true;

      if (minMagnitude && !isNaN(minMag) && eventMag < minMag) return false;
      if (maxMagnitude && !isNaN(maxMag) && eventMag > maxMag) return false;

      return true;
    })

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const paginatedDisasters = filteredDisasters.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredDisasters.length / itemsPerPage);

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(currentPage - 2, 1);
    let end = Math.min(start + maxVisible - 1, totalPages);

    if (end - start < maxVisible - 1) {
      start = Math.max(end - maxVisible + 1, 1);
    }

    if (start > 1) {
      pages.push(1);
      if (start > 2) pages.push("...");
    }

    for (let i = start; i <= end; i++) pages.push(i);

    if (end < totalPages) {
      if (end < totalPages - 1) pages.push("...");
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4">
        🌍 Epicenter <small className="text-muted">Disaster Feed</small>
      </h1>

      {/* Search Input */}
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search disasters by title, location, or type..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Filter Buttons */}
      <div className="btn-group mb-3">
        <button
          className={`btn btn-outline-primary ${filter === "ALL" ? "active" : ""}`}
          onClick={() => setFilter("ALL")}
        >
          All
        </button>
        <button
          className={`btn btn-outline-danger ${filter === "TYPHOON" ? "active" : ""}`}
          onClick={() => setFilter("TYPHOON")}
        >
          Typhoons
        </button>
        <button
          className={`btn btn-outline-warning ${filter === "EARTHQUAKE" ? "active" : ""}`}
          onClick={() => setFilter("EARTHQUAKE")}
        >
          Earthquakes
        </button>
      </div>

      {/* Magnitude Filter (only visible for Earthquakes) */}
      {filter === "EARTHQUAKE" && (
        <div className="mb-3 d-flex align-items-center gap-2">
          <div className="d-flex align-items-center">
            <label className="me-2">Min:</label>
            <input
              type="number"
              min="0"
              step="0.1"
              className="form-control"
              style={{ width: "100px" }}
              placeholder="e.g. 4.0"
              value={minMagnitude}
              onChange={(e) => setMinMagnitude(e.target.value)}
            />
          </div>
          <div className="d-flex align-items-center">
            <label className="me-2">Max:</label>
            <input
              type="number"
              min="0"
              step="0.1"
              className="form-control"
              style={{ width: "100px" }}
              placeholder="e.g. 6.0"
              value={maxMagnitude}
              onChange={(e) => setMaxMagnitude(e.target.value)}
            />
          </div>
        </div>
      )}

      {loading && <p>Loading disasters...</p>}
      {!loading && filteredDisasters.length === 0 && (
        <div className="alert alert-info">No disasters found.</div>
      )}

      {/* Disaster Cards */}
      <div className="row">
        {paginatedDisasters.map((event) => (
          <div key={event.id} className="col-md-6 col-lg-4 mb-3">
            <div
              className="disaster-wrapper"
              style={{ position: "relative" }}
              onMouseEnter={() => setSelectedDisaster(event)}
              onMouseLeave={() => setSelectedDisaster(null)}
            >
              <DisasterCard event={event} />
              {selectedDisaster === event && (
                <div
                  className="hover-modal"
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    zIndex: 1000,
                    width: "300px",
                    backgroundColor: "white",
                    border: "1px solid #ccc",
                    padding: "1rem",
                    boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
                  }}
                >
                  <h5>{event.title}</h5>
                  <p><strong>Type:</strong> {event.type}</p>
                  <p><strong>Location:</strong> {event.location}</p>
                  {event.description && <p>{event.description}</p>}
                  {event.mapUrl && (
                    <p>
                      <strong>Map:</strong>{" "}
                      <a href={event.mapUrl} target="_blank" rel="noopener noreferrer">
                        View Map
                      </a>
                    </p>
                  )}
                  {event.sourceUrl && (
                    <p>
                      <strong>Official Source:</strong>{" "}
                      <a href={event.sourceUrl} target="_blank" rel="noopener noreferrer">
                        {event.source}
                      </a>
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="mt-4">
          <ul className="pagination justify-content-center">
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              >
                Previous
              </button>
            </li>

            {getPageNumbers().map((page, index) =>
              page === "..." ? (
                <li key={index} className="page-item disabled">
                  <span className="page-link">...</span>
                </li>
              ) : (
                <li key={index} className={`page-item ${currentPage === page ? "active" : ""}`}>
                  <button className="page-link" onClick={() => setCurrentPage(page)}>
                    {page}
                  </button>
                </li>
              )
            )}

            <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              >
                Next
              </button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}

export default App;
