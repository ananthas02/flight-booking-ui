import hotel from "../assets/hotel.jpg";
import hotel1 from "../assets/hotel1.jpg";
import hotel2 from "../assets/hotel2.jpg";
import hotel3 from "../assets/hotel3.jpg";
import hotel4 from "../assets/hotel4.jpg";

export default function HotelGallery() {
  return (
    <div className="mt-8 px-4">
      <div className="grid grid-cols-[2fr_1fr] gap-4 h-[420px] sm:grid-cols-2 sm:h-auto">

        {/* LEFT BIG IMAGE */}
        <img
          src={hotel}
          className="w-full h-full object-cover rounded-2xl shadow-lg"
          alt="Hotel Hallway"
        />

        {/* RIGHT 4 IMAGES */}
        <div className="grid grid-rows-2  h-full">

          {/* TOP ROW */}
          <div className="grid grid-cols-2 ">
            <img
              src={hotel1}
              className="w-full h-full object-cover  shadow-lg"
              alt="Hotel Room"
            />
            <img
              src={hotel2}
              className="w-full h-full object-cover  shadow-lg"
              alt="Hotel Room"
            />
          </div>

          {/* BOTTOM ROW */}
          <div className="grid grid-cols-2 ">
            <img
              src={hotel3}
              className="w-full h-full object-cover  shadow-lg"
              alt="Reception"
            />
            <img
              src={hotel4}
              className="w-full h-full object-cover  shadow-lg"
              alt="Bedroom"
            />
          </div>

        </div>
      </div>
    </div>
  );
}
