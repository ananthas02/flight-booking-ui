import Header from "../component/Header";
import SeatSelection from "../component/SeatSelection";
import FlightSelectionPage from "../component/FlightSelectionPage";

import NewsletterFooter from "../component/NewsletterFooter";   


export default function HotelDetailss() {
  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-8">
      

        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="md:col-span-2">

          
           <SeatSelection/>
           <FlightSelectionPage/>
           <NewsletterFooter/>
          </div>

        </div>
      </main>
    </>
  );
}
