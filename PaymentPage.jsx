import { FaCcVisa, FaCcMastercard, FaCcAmex, FaCcDiscover } from "react-icons/fa";

export default function PaymentPage() {
  return (
    <div className="bg-gray-50 min-h-screen p-6 flex justify-center">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* LEFT SIDE */}
        <div className="md:col-span-2 space-y-6">

          {/* Pay in your card currency */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-700">Pay in your card currency</h2>
            <p className="text-gray-500 mt-2 text-sm">
              As a Visa or Mastercard credit cardholder, you can pay in the currency of the country where your card was issued.
            </p>
          </div>

          {/* Payment method */}
          <div className="bg-blue-50 p-6 rounded-xl shadow-sm border border-blue-100">
            <h2 className="text-xl font-semibold text-gray-700">
              Select your preferred payment method
            </h2>

            {/* Card Icons */}
            <div className="flex items-center gap-4 mt-4">
              <FaCcAmex className="text-4xl text-blue-700" />
              <FaCcDiscover className="text-4xl text-orange-500" />
              <FaCcMastercard className="text-4xl text-red-600" />
              <FaCcVisa className="text-4xl text-blue-600" />
            </div>

            <button className="mt-6 bg-blue-700 text-white px-6 py-2 rounded-lg font-medium">
              VISA
            </button>

            {/* FORM FIELDS */}
            <div className="mt-6 space-y-4">

              {/* Card Number */}
              <div>
                <label className="text-sm font-medium text-gray-600">Debit / Credit Card Number</label>
                <input
                  type="text"
                  className="w-full bg-white border border-gray-300 rounded-lg p-3 mt-2 text-gray-700"
                  placeholder="Enter the card number"
                />
              </div>

              {/* Expiry & CVV */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Month</label>
                  <select
                    className="w-full bg-white border border-gray-300 rounded-lg p-3 mt-2 text-gray-700"
                  >
                    <option>Month</option>
                    {[...Array(12)].map((_, i) => (
                      <option key={i}>{String(i + 1).padStart(2, "0")}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">Year</label>
                  <select
                    className="w-full bg-white border border-gray-300 rounded-lg p-3 mt-2 text-gray-700"
                  >
                    <option>Year</option>
                    {[2025, 2026, 2027, 2028].map((y) => (
                      <option key={y}>{y}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">CVV / CVC</label>
                  <input
                    type="text"
                    className="w-full bg-white border border-gray-300 rounded-lg p-3 mt-2 text-gray-700"
                    placeholder="CVV"
                  />
                </div>
              </div>

              {/* Name on Card */}
              <div>
                <label className="text-sm font-medium text-gray-600">Name on Card</label>
                <input
                  type="text"
                  className="w-full bg-white border border-gray-300 rounded-lg p-3 mt-2 text-gray-700"
                  placeholder="Enter the name printed on Card"
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-sm font-medium text-gray-600">Email Address (optional)</label>
                <input
                  type="email"
                  className="w-full bg-white border border-gray-300 rounded-lg p-3 mt-2 text-gray-700"
                  placeholder="Email address"
                />
              </div>
            </div>

            {/* BILLING ADDRESS SECTION */}
            <h3 className="text-lg font-semibold text-gray-700 mt-8">Billing Address</h3>

            <div className="mt-4 space-y-4">

              {/* Country */}
              <div>
                <label className="text-sm font-medium text-gray-600">Country / Region</label>
                <select
                  className="w-full bg-white border border-gray-300 rounded-lg p-3 mt-2 text-gray-700"
                >
                  <option>Select country/region</option>
                  <option>India</option>
                  <option>UAE</option>
                  <option>USA</option>
                  <option>UK</option>
                </select>
              </div>

              {/* Postal */}
              <div>
                <label className="text-sm font-medium text-gray-600">Postal / ZIP code</label>
                <input
                  type="text"
                  className="w-full bg-white border border-gray-300 rounded-lg p-3 mt-2 text-gray-700"
                  placeholder="Postal code"
                />
              </div>

              {/* Address line 1 */}
              <div>
                <label className="text-sm font-medium text-gray-600">Address line 1</label>
                <input
                  type="text"
                  className="w-full bg-white border border-gray-300 rounded-lg p-3 mt-2 text-gray-700"
                  placeholder="Address line 1"
                />
              </div>

              {/* Address line 2 */}
              <div>
                <label className="text-sm font-medium text-gray-600">Address line 2 (optional)</label>
                <input
                  type="text"
                  className="w-full bg-white border border-gray-300 rounded-lg p-3 mt-2 text-gray-700"
                  placeholder="Address line 2"
                />
              </div>

              {/* Town / City */}
              <div>
                <label className="text-sm font-medium text-gray-600">Town / City</label>
                <input
                  type="text"
                  className="w-full bg-white border border-gray-300 rounded-lg p-3 mt-2 text-gray-700"
                  placeholder="Town / City"
                />
              </div>

              {/* State */}
              <div>
                <label className="text-sm font-medium text-gray-600">State (optional)</label>
                <input
                  type="text"
                  className="w-full bg-white border border-gray-300 rounded-lg p-3 mt-2 text-gray-700"
                  placeholder="State"
                />
              </div>

              {/* Checkbox */}
              <div className="flex items-center gap-2 mt-2">
                <input type="checkbox" className="w-4 h-4" />
                <p className="text-sm text-gray-600">
                  I agree to the Travel Mania{" "}
                  <span className="text-blue-600 underline cursor-pointer">terms and conditions</span>.
                </p>
              </div>

              {/* Confirm Payment */}
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg mt-6 font-medium text-sm">
                Confirm Payment
              </button>

              {/* Back */}
              <button className="w-full text-center text-gray-600 mt-3 hover:underline">
                Back
              </button>

            </div>
          </div>
        </div>

        {/* RIGHT SIDE SUMMARY */}
        <div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 sticky top-10">
            <h3 className="text-gray-700 font-semibold text-lg">Booking summary</h3>

            <p className="text-gray-600 mt-3">
              <span className="font-semibold">Dubai Desert Safari with BBQ Dinner</span>
            </p>

            <p className="text-gray-500 text-sm mt-1">13 Nov 2022 (1 day)</p>

            <div className="border-t border-gray-200 mt-4 pt-4">
              <p className="text-gray-700">
                <span className="font-semibold">Total:</span> $364
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
