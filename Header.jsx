export default function Header() {
  return (
    <header className="bg-blue-600 text-white flex items-center justify-between px-4 md:px-10 py-4">
      
      {/* LEFT MENU */}
      <div className="hidden md:flex items-center gap-6 text-sm font-medium">
        <span className="cursor-pointer flex items-center gap-1">
          ✈ Find Flight
        </span>
        <span className="cursor-pointer flex items-center gap-1">
          🏨 Find Stays
        </span>
        <span className="cursor-pointer flex items-center gap-1">
          🚕 Airport Taxi
        </span>
      </div>

      {/* LOGO */}
      <h1
        className="
          text-3xl md:text-4xl
          font-extrabold 
          tracking-wider 
          bg-linear-to-br 
          from-gray-300 
          via-gray-100 
          to-gray-400 
          text-transparent 
          bg-clip-text 
          drop-shadow-md
          cursor-pointer
        "
      >
        TRAVEL
      </h1>

      {/* RIGHT BUTTONS */}
      <div className="flex gap-3">
        <button className="bg-white text-blue-600 px-4 py-1.5 rounded-md text-sm font-semibold hover:bg-gray-100 transition">
          Login
        </button>
        <button className="bg-black text-white px-4 py-1.5 rounded-md text-sm font-semibold hover:bg-gray-800 transition">
          Sign Up
        </button>
      </div>

    </header>

  
  );
}
