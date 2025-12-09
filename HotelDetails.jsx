import Header from "../components/Header";
import HotelInfo from "../components/HotelInfo";
import HotelGallery from "../components/HotelGallery";
// import BookingCard from "../components/BookingCard";
import Facilities from "../components/Facilities";
import Location from "../components/Location";
import Description from "../components/Description";
import HotelOverviewSection from "../components/HotelOverviewSection";
import Descriptions from "../components/Descriptions";    
import CheckinInfo from "../components/CheckinInfo";
import UserRatings from "../components/UserRatings";   
import FAQSection from "../components/FAQSection";   
import Footer from "../components/Footer";  




export default function HotelDetails() {
  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <HotelInfo />
        <HotelGallery />
         <HotelOverviewSection />

        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="md:col-span-2">

            <Description />
            <Facilities />
            <Location />
            <Descriptions/>
            <CheckinInfo/>
            <UserRatings/>
            <FAQSection/>
            <Footer/>
           
          </div>

          {/* <div>
            <BookingCard />
          </div> */}
        </div>
      </main>
    </>
  );
}
