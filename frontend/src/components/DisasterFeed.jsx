// src/components/DisasterFeed.jsx
import DisasterCard from "./DisasterCard";

function DisasterFeed({ disasters }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {disasters.map((event) => (
        <DisasterCard key={event.id} event={event} />
      ))}
    </div>
  );
}

export default DisasterFeed;
