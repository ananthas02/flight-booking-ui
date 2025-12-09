export default function NewsletterFooter() {
  return (
    <div className="w-full bg-white mt-20">

      {/* NEWSLETTER BOX */}
      <div className="bg-blue-600 text-white max-w-6xl mx-auto p-10 rounded-2xl shadow-md">

  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">

    {/* LEFT TEXT */}
    <h2 className="text-3xl font-semibold leading-tight">
      Subscribe for <br /> Latest Newsletter
    </h2>

    {/* RIGHT INPUT BOX */}
    <div className="bg-white rounded-full flex items-center px-4 py-2 w-full md:w-auto max-w-md">
      <input
        type="email"
        placeholder="Your Email Address"
        className="flex-1 text-gray-700 outline-none"
      />
      <button className="bg-blue-600 text-white px-12 py-1 rounded-full">
        Subscribe
      </button>
    </div>

  </div>

</div>

      {/* FOOTER SECTION */}
      <footer className="mt-16 px-10 pb-10">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* LOGO + TEXT */}
          <div>
            <h2 className="text-3xl font-bold text-blue-600">TRAVEL</h2>
            <p className="mt-4 text-gray-600 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-4 text-blue-600 text-xl">
              <i className="fab fa-facebook"></i>
              <i className="fab fa-twitter"></i>
              <i className="fab fa-instagram"></i>
              <i className="fab fa-youtube"></i>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-gray-600 text-sm">
              <li>Home</li>
              <li>About Us</li>
              <li>Host A Venue</li>
              <li>Blog</li>
              <li>Hotel</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* GET IN TOUCH */}
          <div>
            <h3 className="font-semibold text-lg">Get In Touch</h3>

            <ul className="mt-4 space-y-3 text-gray-700 text-sm">
              <li className="flex items-center gap-2">
                📞 +1 12345 67890
              </li>
              <li className="flex items-center gap-2">
                📧 example@gmail.com
              </li>
              <li className="flex items-start gap-2">
                📍 1014 N Main St, Miami,<br />
                Oklahoma, 74354, United States
              </li>
            </ul>
          </div>

          {/* INSTAGRAM IMAGES */}
          <div>
            <h3 className="font-semibold text-lg">Follow Us On @instagram</h3>

            <div className="grid grid-cols-3 gap-2 mt-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="w-full h-20 bg-gray-300 rounded-md"
                ></div>
              ))}
            </div>
          </div>
        </div>

        {/* COPYRIGHT BAR */}
        <div className="mt-10 bg-blue-600 text-white text-center py-3 rounded-md">
          © 2023 All rights reserved
        </div>
      </footer>
    </div>
  );
}
