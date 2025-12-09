import { useState } from "react";
import { FaStar, FaChevronRight } from "react-icons/fa";

const reviews = [
  {
    name: "Rholindah",
    country: "Uganda",
    date: "12 January 2024",
    text: "Superb experience with luxurious accommodations and attentive staff. Highly recommend for comfortable getaway.",
    type: "Visited with a partner or spouse",
  },
  {
    name: "Danisa",
    country: "Zimbabwe",
    date: "28 December 2023",
    text: "Amazing hospitality and very clean rooms. Perfect stay!",
    type: "Visited with family",
  },
  {
    name: "Ananth",
    country: "India",
    date: "05 February 2024",
    text: "Fantastic service and great location near airport.",
    type: "Visited for business",
  },
  {
    name: "Rahul",
    country: "India",
    date: "01 March 2024",
    text: "Rooms were neat and staff were very polite.",
    type: "Visited with friends",
  },
];

export default function UserRatings() {
  const [startIndex, setStartIndex] = useState(0);

  const nextReviews = () => {
    setStartIndex((prev) => (prev + 2) % reviews.length);
  };

  return (
    <section className="mt-10 bg-white p-4 rounded-lg shadow-sm max-w-[650px] w-full relative">

      {/* ✅ HEADER */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold mb-1">User ratings</h2>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <span className="flex items-center gap-1 text-yellow-500 font-semibold">
              <FaStar /> 8.4
            </span>
            <span className="font-medium">Fabulous</span>
            <span className="text-gray-500">(1694 reviews)</span>
          </div>
        </div>

        <button className="text-sm text-blue-600 font-semibold">
          See all reviews
        </button>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        <RatingBar label="Good value" value="4.4" percent="88%" />
        <RatingBar label="Facilities" value="4.2" percent="84%" />
        <RatingBar label="Quality of service" value="4.4" percent="88%" />
        <RatingBar label="Ease of access" value="4.5" percent="90%" />
      </div>


      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold">What guests loved most</h3>
     <div className="flex justify-end">
 
</div>

        <button
          onClick={nextReviews}
          className="w-10 h-10 flex items-center justify-center pd-bottom- rounded-full border shadow hover:bg-gray-100"
        >
          <FaChevronRight />
        </button>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ReviewCard {...reviews[startIndex]} />
        <ReviewCard {...reviews[(startIndex + 1) % reviews.length]} />
      </div>
    </section>
  );
}

function RatingBar({ label, value, percent }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-700">{label}</span>
        <span className="font-semibold">{value}</span>
      </div>

      <div className="w-full h-2 bg-gray-200 rounded-full">
        <div
          className="h-2 bg-orange-400 rounded-full"
          style={{ width: percent }}
        ></div>
      </div>
    </div>
  );
}

/* ✅ REVIEW CARD */
function ReviewCard({ name, country, date, text, type }) {
  return (
    <div className="border rounded-lg p-4">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-gray-200 rounded-full"></div>

        <div>
          <p className="font-semibold text-sm">{name}</p>
          <p className="text-xs text-gray-500">{country}</p>
        </div>
      </div>

      <p className="text-sm text-gray-700 mb-3">{text}</p>

      <div className="text-xs text-gray-500">
        <p>{type}</p>
        <p>Posted {date} on Booking.com</p>
      </div>
    </div>
  );
}
