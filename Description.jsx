import { useState } from "react";
import roomImg from "../assets/hotel1.jpg";

export default function Description() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1 room, 2 adults");

  return (
    <section className="w-full bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-10">

        {/* TOP FILTER BAR */}
        <div className="bg-white p-6 rounded-xl shadow grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="text-xs font-semibold text-gray-600">Check-in</label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm w-full mt-1"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-600">Check-out</label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm w-full mt-1"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-600">Guests</label>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="border rounded-md px-3 py-2 text-sm w-full mt-1"
            >
              <option>1 room, 1 adult</option>
              <option>1 room, 2 adults</option>
              <option>1 room, 3 adults</option>
              <option>2 rooms, 4 adults</option>
            </select>
          </div>
        </div>

        {/* ROOMS */}
        <RoomBlock title="Classic king bed" /> {/* both offers */}
        <RoomBlock title="Classic double or twin bed" showBreakfastOnly /> {/* only breakfast */}
      </div>
    </section>
  );
}

/* ===========================================================
   ROOM BLOCK
   =========================================================== */
function RoomBlock({ title, showBreakfastOnly }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow grid grid-cols-1 md:grid-cols-3 gap-6">

      {/* LEFT CONTENT */}
      <div className="md:col-span-2 flex gap-4 border rounded-lg p-4">
        <img
          src={roomImg}
          alt="Room"
          className="w-36 h-36 object-cover rounded-lg"
        />

        <div className="flex flex-col justify-between">
          <div>
            <h3 className="text-blue-600 font-semibold text-lg">{title}</h3>
            <p className="text-sm text-gray-500 mt-1">👤 2 adults</p>
            <p className="text-sm text-gray-500 mt-1">✅ Wheelchair accessible</p>
          </div>

          <button className="text-blue-600 text-sm font-semibold mt-2">
            See room details →
          </button>
        </div>
      </div>

      {/* RIGHT OFFERS */}
      <div className="space-y-4">

        {/* OFFER 1: Breakfast */}
        <div className="border rounded-lg p-1 relative">
          <div className="flex items-center justify-between mb-2">
            <p className="text-green-600 text-sm font-semibold">☕ Breakfast included</p>
            <span className="bg-green-100 text-green-700   text-xs font-semibold px-2 py-1 rounded">
              -40% TODAY
            </span>
          </div>

          <div className="absolute top-8 right-4 text-right">
            <p className="text-xs md:text-sm line-through text-gray-400 pb-1">$600</p>
            <p className="text-lg md:text-2xl font-bold text-black">$360</p>
            <p className="text-[11px] text-gray-500">per night · VAT included</p>
          </div>

          <ul className="text-sm text-gray-600 space-y-1 mb-6 mt-16">
            <li>✔ Pay now</li>
            <li>✔ Non-refundable</li>
          </ul>

          <div className="flex items-center justify-between pt-3 border-t">
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                style={{ borderWidth: "6px" }}
                className="w-5 h-5 bg-black border-black rounded-sm checked:bg-black checked:border-black"
              />
              Protect my booking
            </label>

            <button className="bg-blue-600 text-white px-6 py-2 text-sm rounded-md hover:bg-blue-700">
              Book
            </button>
          </div>
        </div>

        {/* OFFER 2: Room only */}
        {!showBreakfastOnly && (
          <div className="border rounded-lg p-4 relative">
            <p className="text-sm font-semibold text-gray-700 mb-2">Room only</p>

            <div className="absolute top-8 right-4 text-right">
              <p className="text-xs md:text-sm line-through text-gray-400 pb-1">$600</p>
              <p className="text-lg md:text-2xl font-bold text-black">$360</p>
              <p className="text-[11px] text-gray-500">per night · VAT included</p>
            </div>

            <ul className="text-sm text-gray-600 space-y-1 mb-6 mt-16">
              <li>✔ Free cancellation</li>
              <li>✔ Pay on arrival</li>
            </ul>

            <div className="flex items-center justify-between pt-3 border-t">
              <label className="flex items-center gap-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  style={{ borderWidth: "6px" }}
                  className="w-5 h-5 bg-black border-black rounded-sm checked:bg-black checked:border-black"
                />
                Protect my booking
              </label>

              <button className="bg-blue-600 text-white px-6 py-2 text-sm rounded-md hover:bg-blue-700">
                Book
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
