import { 
  FaWheelchair, FaWifi, FaSwimmingPool, FaHotel, FaCar, FaBus,
  FaSpa, FaBell, FaChild, FaGlassCheers 
} from "react-icons/fa";

export default function Facilities() {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold mb-6">Facilities</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-gray-800">

        {/* Column 1 */}
        <div className="space-y-6">
          <FacilityGroup
            icon={<FaWheelchair />}
            title="Accessibility"
            items={["Wheelchair-accessible", "Lift access"]}
          />

          <FacilityGroup
            icon={<FaWifi />}
            title="Internet"
            items={["Wi-fi"]}
          />

          <FacilityGroup
            icon={<FaHotel />}
            title="Conveniences"
            items={[
              "Air conditioning in public areas",
              "Hotel safe",
              "Currency exchange facilities",
              "Shop",
            ]}
          />

          <FacilityGroup
            icon={<FaSwimmingPool />}
            title="Pool"
            items={["Outdoor freshwater pool"]}
          />
        </div>

        {/* Column 2 */}
        <div className="space-y-6">
          <FacilityGroup
            icon={<FaCar />}
            title="Parking"
            items={["Car park"]}
          />

          <FacilityGroup
            icon={<FaBus />}
            title="Transportation"
            items={["Car hire", "Airport Shuttle"]}
          />

          <FacilityGroup
            icon={<FaSpa />}
            title="Wellness"
            items={[
              "Gym",
              "Sauna",
              "Steam bath",
              "Hot tub",
              "Massage",
              "Hairdressing salon",
              "Beauty salon",
              "Spa centre",
              "Fitness",
            ]}
          />
        </div>

        {/* Column 3 */}
        <div className="space-y-6">
          <FacilityGroup
            icon={<FaBell />}
            title="Guest Services"
            items={[
              "24-hour reception",
              "Check-in hour",
              "Check-out hour",
              "Room service",
              "Laundry service",
              "Medical service",
              "Multilingual staff",
              "Bellboy service",
            ]}
          />

          <FacilityGroup
            icon={<FaChild />}
            title="Family friendly"
            items={["Babysitting service", "Children playground"]}
          />

          <FacilityGroup
            icon={<FaGlassCheers />}
            title="Things to do"
            items={["Nightclub", "Squash", "Golf"]}
          />
        </div>

      </div>
    </section>
  );
}

/* 🔹 Reusable Group Component */
function FacilityGroup({ icon, title, items }) {
  return (
    <div>
      <h3 className="flex items-center gap-2 font-semibold text-gray-900 mb-2">
        <span className="text-lg">{icon}</span> {title}
      </h3>

      <ul className="text-sm text-gray-700 space-y-1">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            {/* ✔ CHECKMARK in gray */}
            <span className="text-gray-500">✔</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
