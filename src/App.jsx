import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SectionThree from "./components/SectionThree";
import SectionFour from "./components/SectionFour";
import SectionSix from "./components/SectionSix";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />

      <main className="overflow-hidden">
        <Hero />
        <SectionThree />
        <SectionFour />
       
        <SectionSix />
      
      </main>

      <Footer />
    </>
  );
}
