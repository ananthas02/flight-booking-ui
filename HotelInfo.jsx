export default function HotelInfo() {
  return (
    <div className="mt-4">
      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-2">
        Home &gt; Attractions &gt; Mövenpick Grand Al Bustan Dubai
      </p>

      {/* Hotel Name and Address */}
      <div className="mt-2">
        <h2 className="text-3xl font-bold">
          Mövenpick Grand Al Bustan Dubai
        </h2>
        <p className="text-gray-500 mt-1">
          Casablanca Road, Garhoud, Dubai
        </p>

        {/* Rating and Reviews */}
       <div className="flex flex-wrap items-center gap-3 mt-3 font-sans">
  {/* Rating */}
  <span className="bg-green-500 text-white px-3 py-1 rounded font-bold text-sm">
    8.4
  </span>

  {/* Reviews */}
  <p className="text-gray-600 text-sm">
    Fabulous (1,778 reviews)
  </p>

  {/* See all reviews link */}
  <span className="text-blue-600 cursor-pointer font-medium text-sm hover:underline">
    See all reviews
  </span>

  {/* Best seller badge */}
  <span className="bg-blue-900 text-white px-3 py-1 rounded font-bold text-sm">
    #7 Best Seller In India
  </span>
</div>


      </div>
    </div>
  );
}
