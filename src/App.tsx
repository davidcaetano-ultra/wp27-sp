import { CheckoutModalProvider } from "./components/CheckoutModalContext";
import { Footer } from "./components/Footer";
import { FloatingWhatsapp } from "./components/FloatingWhatsapp";
import { Hero } from "./components/sections/Hero";
import { BrandRibbon } from "./components/sections/BrandRibbon";
import { Method } from "./components/sections/Method";
import { SinaisInchada } from "./components/sections/SinaisInchada";
import { Truth } from "./components/sections/Truth";
import { Learnings } from "./components/sections/Learnings";
import { Experts } from "./components/sections/Experts";
import { DateLocation } from "./components/sections/DateLocation";
import { Offer } from "./components/sections/Offer";
import { Benefits } from "./components/sections/Benefits";
import { SocialProof } from "./components/sections/SocialProof";
import { Faq } from "./components/sections/Faq";

function App() {
  return (
    <CheckoutModalProvider>
      <main className="overflow-x-hidden">
        <Hero />
        <BrandRibbon />
        <Method />
        <SinaisInchada />
        <Truth />
        <Learnings />
        <Experts />
        <DateLocation />
        <Offer />
        <Benefits />
        <SocialProof />
        <Faq />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </CheckoutModalProvider>
  );
}

export default App;
