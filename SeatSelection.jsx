import { useState } from "react";
import { FaPlane, FaChair, FaTimes } from "react-icons/fa";

const seatTypes = {
  c: "bg-cyan-500 hover:bg-cyan-600",     // Available
  p: "bg-purple-500 hover:bg-purple-600", // Preferred
  o: "bg-amber-500 hover:bg-amber-600",   // Extra legroom
  x: "bg-gray-400",                       // Blocked
  selected: "bg-green-500",              // Selected
};


// ✅ EXACT SEAT LAYOUT
const layout = {
  16: ["c", "o", "o", "x", "x", "x", "x", "x", "x"],
  17: ["x", "x", "x", "x", "x", "x", "c", "x", "x"],
  18: ["x", "x", "x", "x", "x", "x", "c", "x", "x"],
  19: ["c", "c", "x", "selected", "c", "c", "x", "x", "c"],
  20: ["x", "x", "x", "x", "x", "x", "c", "x", "x"],
  21: ["c", "x", "c", "c", "c", "x", "c", "c", "c"],
  22: ["x", "x", "x", "x", "x", "x", "c", "x", "x"],
  23: ["p", "p", "p", "c", "o", "c", "c", "c", "c"],
  24: ["c", "x", "c", "p", "p", "p", "c", "o", "o"],
  25: ["c", "c", "c", "c", "x", "x", "x", "x", "c"],
  26: ["x", "x", "x", "x", "x", "x", "c", "x", "x"],
  27: ["c", "c", "c", "p", "p", "p", "p", "p", "p"],
  28: ["c", "c", "c", "c", "c", "c", "c", "c", "c"],
  29: ["x", "x", "x", "x", "x", "x", "x", "x", "x"],
};

const cols = ["A", "B", "C", "D", "E", "F", "G", "H", "I"];

export default function SeatSelection() {
  const [selectedSeat, setSelectedSeat] = useState("19D");
   const [activeSection, setActiveSection] = useState("16-29");

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white mt-10 rounded-xl shadow">

      {/* =================== ✅ TOP HEADER =================== */}
      <h2 className="text-2xl font-semibold mb-4">Select Flight</h2>
      <div className="flex items-center gap-4 mb-4">
  
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white">
          <FaPlane />
        </div>
        

        <div>
          <p className="text-xs text-gray-500">Thu, 30 May 2024</p>
          <p className="font-semibold">Dubai (DBI) - London (LDN)</p>
        </div>
      </div>

      {/* =================== ✅ BLUE FLIGHT BAR =================== */}
      <div className="bg-blue-600 text-white rounded-lg px-4 py-2 flex justify-between mb-6">
        <span className="font-semibold">DBI - LDN</span>
        <span className="text-sm">Flight duration 8hrs 15minutes</span>
      </div>
      {/* ✅ SEAT TYPE LEGEND TOP BAR */}
<div className="flex flex-wrap items-center justify-start md:justify-center gap-6 mb-4 text-xs">


  {/* Extra Legroom */}
  <div className="flex items-center gap-2">
    <div className="w-7 h-7 rounded bg-cyan-500 text-white flex items-center justify-center">
      <FaChair />
    </div>
    <div>
      <p className="font-semibold">Extra legroom</p>
      <p className="text-gray-500">1452.00 PKR</p>
    </div>
  </div>

  {/* Preferred */}
  <div className="flex items-center gap-2">
    <div className="w-7 h-7 rounded bg-amber-500 text-white flex items-center justify-center">
      <FaChair />
    </div>
    <div>
      <p className="font-semibold">Preferred</p>
      <p className="text-gray-500">1868.00 PKR</p>
    </div>
  </div>

  {/* Standard */}
  <div className="flex items-center gap-2">
    <div className="w-7 h-7 rounded bg-purple-500 text-white flex items-center justify-center">
      <FaChair />
    </div>
    <div>
      <p className="font-semibold">Standard</p>
    </div>
  </div>

  {/* Occupied */}
  <div className="flex items-center gap-2">
    <div className="w-7 h-7 rounded bg-gray-400 text-white flex items-center justify-center">
      <FaTimes />
    </div>
    <div>
      <p className="font-semibold">Occupied</p>
    </div>
  </div>

</div>


      {/* =================== ✅ MAIN GRID =================== */}
      <div className="grid grid-cols-4 gap-6">

        {/* =================== ✅ LEFT PASSENGER INFO =================== */}
        <div className="space-y-4">

          <div className="bg-gray-100 p-4 rounded-lg">
            <div className="flex items-center gap-3 mb-1">
              <span className="bg-green-500 text-white px-3 py-1 rounded text-sm font-bold">19D</span>
              <h4 className="font-semibold">David</h4>
            </div>
            <p className="text-xs text-gray-500">Selected</p>
            <p className="text-xs font-semibold">8667.00 PKR</p>
          </div>

          <div className="bg-gray-100 p-4 rounded-lg">
            <div className="flex items-center gap-3 mb-1">
              <span className="bg-blue-200 text-blue-800 px-3 py-1 rounded text-sm font-bold">JD</span>
              <h4 className="font-semibold">John Doe</h4>
            </div>
            <p className="text-xs text-gray-500">Not Selected</p>
          </div>

          <div className="text-sm font-semibold">
            Sub total: <span className="text-blue-600">8667.00 PKR</span>
          </div>

        </div>

        {/* =================== ✅ SEAT GRID =================== */}
        <div className="col-span-2 overflow-x-auto">

          {/* ✅ COLUMN HEADERS */}
          <div className="grid grid-cols-10 gap-2 mb-2 text-sm text-gray-500">
            <div></div>
            {cols.map((c) => (
              <div key={c} className="text-center">{c}</div>
            ))}
          </div>

          {Object.entries(layout).map(([row, seats]) => (
            <div key={row} className="grid grid-cols-10 gap-2 items-center mb-2">
              <div className="text-sm text-gray-500">{row}</div>

              {seats.map((seat, index) => {
                const seatId = `${row}${cols[index]}`;

                return (
                  <button
                    key={seatId}
                    onClick={() => seat !== "x" && setSelectedSeat(seatId)}
                    disabled={seat === "x"}
                    className={`w-8 h-8 rounded text-white flex items-center justify-center text-xs
                      ${
                        selectedSeat === seatId
                          ? seatTypes.selected
                          : seatTypes[seat]
                      }
                      ${seat === "x" ? "cursor-not-allowed" : "cursor-pointer"}
                    `}
                  >
                {seat === "x" ? <FaTimes /> : <FaPlane />}

                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* =================== ✅ RIGHT FLIGHT DIRECTION =================== */}
      <div className="bg-blue-50 rounded-xl p-4 flex flex-col items-center">
  <h3 className="text-sm font-semibold mb-3">Flight direction</h3>

  {/* ✈️ PLANE BODY */}
  <div className="w-20 h-80 bg-white border rounded-full flex flex-col items-center justify-between py-4">

    {/* ✅ BUSINESS */}
    <div
      onClick={() => setActiveSection("business")}
      className="flex flex-col items-center cursor-pointer"
    >
      <p className="text-[10px] text-gray-500 mb-1">Business</p>
      <div className="grid grid-cols-3 gap-1">
        {Array.from({ length: 9 }).map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded ${
              activeSection === "business" ? "bg-blue-500" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>

    {/* ✅ 16–29 */}
    <div
      onClick={() => setActiveSection("16-29")}
      className="flex flex-col items-center cursor-pointer"
    >
      <p className="text-[10px] text-gray-500 mb-1">16 – 29</p>
      <div className="grid grid-cols-3 gap-1">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded ${
              activeSection === "16-29" ? "bg-blue-500" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>

    {/* ✅ 30–40 */}
    <div
      onClick={() => setActiveSection("30-40")}
      className="flex flex-col items-center cursor-pointer"
    >
      <p className="text-[10px] text-gray-500 mb-1">30 – 40</p>
      <div className="grid grid-cols-3 gap-1">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded ${
              activeSection === "30-40" ? "bg-blue-500" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>

  </div>

  {/* ✅ ACTIVE ROW TEXT */}
  <p className="mt-4 text-xs text-gray-500">
    {activeSection === "business" && "Rows 1 – 16"}
    {activeSection === "16-29" && "Rows 16 – 29"}
    {activeSection === "30-40" && "Rows 30 – 40"}
  </p>
</div>

      </div>

      {/* =================== ✅ CONTINUE BUTTON =================== */}
      <div className="mt-6 flex justify-end">
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700">
          Continue
        </button>
      </div>
    </div>
  );
}
