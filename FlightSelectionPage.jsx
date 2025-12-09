import { useState } from "react";

export default function FlightSelection() {
  const [open, setOpen] = useState({
    0: false,
    1: false,
    2: false,
  });

  const toggle = (i) => {
    setOpen((prev) => ({ ...prev, [i]: !prev[i] }));
  };

  const flights = [
    {
      title: "LDN → DBI",
      duration: "8hrs 15minutes",
      details: "Flight departs 10:30 AM • Arrives 6:45 PM • Emirates",
    },
    {
      title: "LDN → DBI",
      duration: "7hrs 50minutes",
      details: "Flight departs 1:00 PM • Arrives 8:20 PM • Qatar Airways",
    },
    {
      title: "LDN → DBI",
      duration: "6hrs 35minutes",
      details: "Flight departs 5:45 PM • Arrives 12:20 AM • Etihad Airways",
    },
  ];

  return (
    <div className="px-6 mt-6 space-y-4">

      {/* TOP LEFT TITLE */}
   
      {/* FLIGHT LIST */}
      {flights.map((flight, index) => (
        <div
          key={index}
          className="bg-linear-to-r from-blue-600 to-blue-400 text-white rounded-lg"
        >
          {/* Clickable Header */}
          <button
            onClick={() => toggle(index)}
            className="w-full flex justify-between items-center p-4"
          >
            {/* LEFT SIDE — Flight title */}
            <p className="text-lg font-semibold">{flight.title}</p>

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-4">
              <p className="text-sm text-right">
                Flight duration <br /> {flight.duration}
              </p>

              <span className="text-2xl">
                {open[index] ? "▲" : "▼"}
              </span>
            </div>
          </button>

          {/* DETAILS */}
          {open[index] && (
            <div className="bg-white text-gray-700 p-4 rounded-b-lg">
              <p className="text-sm">{flight.details}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
