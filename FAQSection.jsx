import { useState } from "react";
import { FaChevronDown, FaSearch } from "react-icons/fa";

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "What time is check-in and check-out?",
      answer: "Check-in starts at 2:00 PM and check-out is before 12:00 PM.",
    },
    {
      question: "Is breakfast included with the room?",
      answer: "Yes, complimentary breakfast is included with your stay.",
    },
    {
      question: "Do you offer free Wi-Fi?",
      answer: "Yes, free high-speed Wi-Fi is available in all rooms.",
    },
    {
      question: "Is parking available at the hotel?",
      answer: "Yes, free parking is available for all guests.",
    },
    {
      question: "Do you have a fitness center?",
      answer: "Yes, our fitness center is open 24/7 for guests.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="mt-12 bg-white p-6 rounded-lg shadow-md max-w-[700px]">
      {/* ✅ Heading */}
      <h2 className="text-xl font-bold mb-4">Frequently asked questions</h2>

      {/* ✅ FAQ LIST */}
      <div className="border rounded-lg divide-y">
        {faqs.map((item, index) => (
          <div key={index}>
            {/* ✅ QUESTION */}
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex items-center justify-between px-4 py-4 text-sm font-semibold text-left hover:bg-gray-50"
            >
              {item.question}
              <FaChevronDown
                className={`transition-transform ${
                  activeIndex === index ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* ✅ ANSWER */}
            {activeIndex === index && (
              <div className="px-4 pb-4 text-sm text-gray-600">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ✅ SEARCH SECTION */}
      <div className="mt-8">
        <p className="text-sm font-semibold">
          Looking for specific information?
        </p>
        <p className="text-xs text-gray-500 mb-3">
          Search product info, FAQs, reviews
        </p>

        <div className="relative">
          <FaSearch className="absolute left-3 top-3 text-gray-400 text-sm" />
          <input
            type="text"
            placeholder="Type a keyword"
            className="w-full border rounded-md py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* ✅ FEEDBACK BUTTON */}
      <div className="mt-6 text-sm">
        <span className="text-gray-600">Want to suggest something? </span>
        <button className="text-blue-600 font-semibold border border-blue-600 px-3 py-1 rounded-md ml-2 hover:bg-blue-50">
          Leave feedback
        </button>
      </div>
    </section>
  );
}
