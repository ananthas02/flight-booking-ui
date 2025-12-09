import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      {/* ✅ NEWSLETTER SECTION */}
      <div className="max-w-6xl mx-auto mt-16 px-6">
        <div className="bg-blue-600 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <h2 className="text-white text-xl md:text-2xl font-semibold">
            Subscribe for <br /> Latest Newsletter
          </h2>

          {/* ✅ SEARCH STYLE EMAIL INPUT */}
          <div className="flex w-full md:w-[380px] bg-white rounded-full overflow-hidden shadow-sm">
            <input
              type="email"
              placeholder="Search your email..."
              className="flex-1 px-5 py-2 outline-none text-sm"
            />
            <button className="bg-blue-600 text-white font-semibold px-6 text-sm">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* ✅ FOOTER SECTION */}
      <footer className="bg-gray-50 mt-16 pt-14">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* ✅ LOGO + ABOUT */}
          <div>
            <h2 className="text-2xl font-bold text-blue-600 mb-3">
              TRAVEL<span className="text-gray-800">MANIA</span>
            </h2>

            <p className="text-sm text-gray-600 mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit,
              sed do eiusmod tempor.
            </p>

            {/* ✅ ROUND SOCIAL ICONS */}
            <div className="flex gap-3">
              {[FaFacebookF, FaTwitter, FaYoutube, FaInstagram].map((Icon, i) => (
                <div
                  key={i}
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                >
                  <Icon />
                </div>
              ))}
            </div>
          </div>

          {/* ✅ QUICK LINKS */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Home</li>
              <li>About Us</li>
              <li>Host A Venue</li>
              <li>Blog</li>
              <li>Hotel</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* ✅ GET IN TOUCH */}
          <div>
            <h3 className="font-semibold mb-4">Get In Touch</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <span className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-600 text-white">
                  <FaPhoneAlt className="text-xs" />
                </span>
                +1 12345 67890
              </li>
              <li className="flex items-center gap-2">
                <span className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-600 text-white">
                  <FaEnvelope className="text-xs" />
                </span>
                example@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <span className="w-7 h-7 flex items-center justify-center rounded-full bg-blue-600 text-white">
                  <FaMapMarkerAlt className="text-xs" />
                </span>
                1014 N Main St, Miami, Oklahoma, 74354, United States
              </li>
            </ul>
          </div>

          {/* ✅ INSTAGRAM GALLERY */}
          <div>
            <h3 className="font-semibold mb-4">
              Follow Us On @instagram
            </h3>

            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3, 4, 5, 6].map((img) => (
                <div
                  key={img}
                  className="w-full h-20 bg-gray-300 rounded-md"
                ></div>
              ))}
            </div>
          </div>
        </div>

        {/* ✅ BOTTOM BAR */}
        <div className="bg-blue-600 mt-12 py-4 text-center text-white text-sm">
          © 2023 All rights reserved
        </div>
      </footer>
    </>
  );
}
