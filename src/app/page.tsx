import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Wizard from "@/components/Wizard";
import Services from "@/components/Services";
import Rates from "@/components/Rates";
import WhyChooseUs from "@/components/WhyChooseUs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Wizard />
        <Services />
        <Rates />
        <WhyChooseUs />
      </main>
      <Footer />
    </>
  );
}
