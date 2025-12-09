import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

export default function Description() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="mt-12 bg-white p-6 rounded-lg shadow-sm">
      <h2 className="text-2xl font-bold mb-4">
        Description of the accommodation
      </h2>

      {/* ✅ MAIN DESCRIPTION */}
      <p className="text-gray-700 text-sm leading-relaxed">
        This hotel is located on Casablanca Road in the Al Garhoud district, just
        5 minutes from Dubai International Airport. The hotel is only a few
        minutes away from Dubai Creek Golf and Yacht Club, Dubai. The hotel's
        restaurants provide a wide selection of cuisine created by their
        award-winning master chefs, from Thai and Italian to Lebanese. The luxury
        hotel offers a nightclub, a café and a bar. In addition guests can find
        the very best conference facilities and services available. Alternatively
        guests can simply relax with a host of recreational activities. Car park
        is available for those arriving by car. The rooms and suites are spacious
        and very comfortable. Each room comes with an en suite bathroom. All of
        them are well-equipped as standard. There is a swimming pool and paddling
        pool in the grounds. Guests can relax in the hot tub, work out in the gym,
        or play tennis, golf and squash.
      </p>

      {/* ✅ AMENITIES */}
      <div className="mt-6">
        <h3 className="font-semibold mb-2">Amenities</h3>
        <p className="text-gray-700 text-sm leading-relaxed">
          Pamper yourself with a visit to the spa, which offers massages. You can
          take advantage of recreational amenities such as a health club, an
          outdoor pool, and a sauna. Additional amenities at this hotel include
          complimentary wireless Internet access, concierge services, and gift
          shops/newsstands.
        </p>

        {/* ✅ EXTRA CONTENT (HIDDEN / EXPAND) */}
        {showMore && (
          <p className="text-gray-700 text-sm leading-relaxed mt-3">
            Business-friendly amenities include conference rooms, a business
            centre, and express check-in. Guests can enjoy international dining
            experiences and luxury lounge areas for relaxation.
          </p>
        )}
      </div>

      {/* ✅ SHOW MORE BUTTON */}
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
    </section>
  );
}
