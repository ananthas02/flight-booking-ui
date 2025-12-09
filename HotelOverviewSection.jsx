import { useState } from "react";

export default function HotelOverviewSection() {
  const [activeTab, setActiveTab] = useState("Overview");

  const tabs = ["Overview", "Facilities", "Location", "Details", "Reviews"];

  return (
    <div className="w-full mt-6">

      {/* ✅ NAV BAR */}
      <nav className="flex items-center justify-between border-b pb-4">

        {/* LEFT NAV TABS */}
        <div className="flex gap-6 text-gray-600 text-sm font-medium">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 transition ${
                activeTab === tab
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "hover:text-blue-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* RIGHT PRICE INFO */}
        <div className="text-right">
          <p className="text-xl font-bold text-black">$488</p>
          <p className="text-xs text-gray-500">$32 per night</p>
          <p className="text-xs text-gray-500">VAT included</p>
        </div>

      </nav>

      {/* ✅ TAB CONTENT AREA */}
      <div className="bg-white rounded-xl shadow-md mt-6 p-6">

        {/* ✅ OVERVIEW TAB */}
        {activeTab === "Overview" && (
          <>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <span className="text-green-600">📍</span>
              <span className="font-semibold">Superb</span>
              <span>location for Eating!</span>
            </div>

            <div className="grid grid-cols-4 gap-6 mt-6">

              {/* CARD 1 */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border-2 border-green-500 flex items-center justify-center">
                  <span className="text-green-600 font-bold">8.4</span>
                </div>
                <div>
                  <p className="text-sm font-bold">Very good</p>
                  <p className="text-xs text-gray-500">Sightseeing</p>
                </div>
              </div>

              {/* CARD 2 */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border-2 border-green-500 flex items-center justify-center">
                  <span className="text-green-600 font-bold">9.6</span>
                </div>
                <div>
                  <p className="text-sm font-bold">Superb</p>
                  <p className="text-xs text-gray-500">Eating</p>
                </div>
              </div>

              {/* CARD 3 */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border-2 border-green-500 flex items-center justify-center">
                  <span className="text-green-600 font-bold">7.4</span>
                </div>
                <div>
                  <p className="text-sm font-bold">Good</p>
                  <p className="text-xs text-gray-500">Shopping</p>
                </div>
              </div>

              {/* CARD 4 */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border-2 border-green-500 flex items-center justify-center">
                  <span className="text-green-600 font-bold">9.6</span>
                </div>
                <div>
                  <p className="text-sm font-bold">Superb</p>
                  <p className="text-xs text-gray-500">Nightlife</p>
                </div>
              </div>

            </div>
          </>
        )}

        {/* ✅ OTHER TABS PLACEHOLDER */}
        {activeTab === "Facilities" && <p>Facilities content here...</p>}
        {activeTab === "Location" && <p>Location content here...</p>}
        {activeTab === "Details" && <p>Details content here...</p>}
        {activeTab === "Reviews" && <p>Reviews content here...</p>}

      </div>
    </div>
  );
}
