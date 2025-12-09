import Header from "../component/Header";
import PaymentPage from "../componentss/PaymentPage"; 
import Footer from "../components/Footer";

export default function HotelDetailss() {
  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-8">
      

        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="md:col-span-2">
        <PaymentPage/>
        <Footer/>
        
          </div>

        </div>
      </main>
    </>
  );
}
