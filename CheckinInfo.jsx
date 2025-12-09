import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

export default function CheckinInfo() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="mt-12 bg-white p-6 rounded-lg shadow-sm">
      {/* ✅ HEADING */}
      <h2 className="text-2xl font-bold mb-6">
        Check-in and important information
      </h2>

      {/* ✅ CHECK-IN */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Check-in</h3>
        <p className="text-sm text-gray-700">
          Checkin time 2:00 PM - 12:00 PM
        </p>
        <p className="text-sm text-gray-700 mt-1">
          Minimum check-in age: 18
        </p>
      </div>

      {/* ✅ CHECK-OUT */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Check-Out</h3>
        <p className="text-sm text-gray-700">
          Checkout time 12:00 PM
        </p>
      </div>

     

      {/* ✅ INSTRUCTIONS */}
      <div className="mt-6">
        <h3 className="font-semibold mb-3">Instructions</h3>

        <ul className="space-y-3 text-sm text-gray-700">
          {[
            "Extra-person charges may apply and vary depending on property policy",
            "Government-issued photo identification and a credit card, debit card, or cash deposit may be required at check-in for incidental charges",
            "Special requests are subject to availability upon check-in and may incur additional charges; special requests cannot be guaranteed",
            "The name on the credit card used at check-in to pay for incidentals must be the primary name on the guestroom reservation",
            "Guests must contact this property in advance to reserve cribs/infant beds and rollaway/extra beds",
            "This property accepts credit cards, debit cards, and cash",
            "Safety features at this property include a fire extinguisher and a first aid kit",
            "This property affirms that it follows the cleaning and disinfection practices of ALLSAFE (Accor Hotels)",
            "Please note that cultural norms and guest policies may differ by country and by property; the policies listed are provided by the property",
            "Safety features at this property include a fire extinguisher and a first aid kit",
          ].map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              {/* ✅ BLUE DOT ICON */}
              <span className="w-2.5 h-2.5 mt-2 rounded-full bg-blue-600 inline-block"></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
         {/* ✅ SHOW MORE CONTENT */}
      {showMore && (
        <p className="text-gray-700 text-sm leading-relaxed mt-3">
          Business-friendly amenities include conference rooms, a business
          centre, and express check-in. Guests can enjoy international dining
          experiences and luxury lounge areas for relaxation.
        </p>
      )}

        {/* ✅ SHOW MORE / LESS BUTTON */}
        <button
          onClick={() => setShowMore(!showMore)}
          className="mt-4 flex items-center gap-2 text-sm text-gray-700 font-medium"
        >
          {showMore ? "Show less" : "Show more"}
          <FaChevronDown
            className={`transition-transform ${
              showMore ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
    </section>
  );
}
