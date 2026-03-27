import { Header } from "../../components/Header";
import { Hero } from "../../components/Hero";
import { Features } from "../../components/Features";
import { WhyYatri } from "../../components/WhyYatri";
import { CarTypes } from "../../components/CarTypes";
import { ACBus } from "../../components/ACBus";
import { OneWayCab } from "../../components/OneWayCab";
import { CarRentalFeatures } from "../../components/CarRentalFeatures";
import { Footer } from "../../components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Features />
      <WhyYatri />
      <ACBus />
      <OneWayCab />
      <Footer />
    </main>
  );
}
