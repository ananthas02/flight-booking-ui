import { FaMapMarkerAlt } from "react-icons/fa";

export default function Location() {
  const nearbyLocations = [
    { name: "Da Gama", time: "4 minutes" },
    { name: "Iris Village", time: "6 minutes" },
    { name: "City Walk Mall", time: "8 minutes" },
    { name: "Dubai Museum", time: "10 minutes" },
    { name: "Jumeirah Beach", time: "12 minutes" },
    { name: "Burj Khalifa", time: "15 minutes" },
  ];

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold mb-6">Location</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

        {/* ✅ LEFT SIDE - DISTANCE LIST */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <FaMapMarkerAlt className="text-gray-600" />
            <p className="font-semibold text-gray-800">
              Nearby Top Locations
            </p>
          </div>

          <div className="flex justify-between text-sm text-gray-500 mb-2 pr-6">
            <span>Place</span>
            <span>Walk / Distance</span>
          </div>

          <ul className="space-y-3">
            {nearbyLocations.map((item, index) => (
              <li
                key={index}
                className="flex justify-between items-center pb-2 text-sm text-gray-700"
              >
                <span className="flex items-center gap-2">
                  <span className="text-gray-400">○</span>
                  {item.name}
                </span>
                <span>{item.time}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ✅ RIGHT SIDE - GOOGLE MAP */}
        <div className="w-full h-80 rounded-lg overflow-hidden ">
          <iframe
            title="Dubai Map"
            src="https://www.google.com/maps?q=Dubai&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
