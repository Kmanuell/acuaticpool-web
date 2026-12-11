import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BentoProject from "./components/BentoProject";
import StepSection from "./components/StepSection";
import GlassMarquee from "./components/GlassMarquee";
import AboutSection from "./components/AboutSection";
import SolutionsSection from "./components/SolutionsSection";
import VisualBanner from "./components/VisualBanner";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import videoDesign from "./assets/video/video-paso1-diseno.mp4";
import videoImport from "./assets/video/video-paso2-importacion.mp4";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BentoProject />
        <StepSection id="diseno" src={videoDesign} step="Paso 1" title="DISEÑAMOS TU PARQUE." text="Del terreno a la idea: definimos las atracciones y la experiencia de tu parque acuático." cta="CONSULTAR PROYECTO" />
        <GlassMarquee />
        <StepSection id="importacion" src={videoImport} step="Paso 2" title="TRAEMOS TODO DESDE CHINA." text="Coordinamos con nuestros socios comerciales el equipamiento indispensable de tu proyecto." cta="SOLICITAR COTIZACIÓN" primary />
        <AboutSection />
        <SolutionsSection />
        <VisualBanner />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
