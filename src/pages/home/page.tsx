import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import DespreNoi from './components/DespreNoi';
import DeCeSunnyville from './components/DeCeSunnyville';
import EducatieExperienta from './components/EducatieExperienta';
import Program from './components/Program';
import Activitati from './components/Activitati';
import Galerie from './components/Galerie';
import Recenzii from './components/Recenzii';
import CtaFinal from './components/CtaFinal';
import FAQ from './components/FAQ';
import FormularVizita from './components/FormularVizita';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div style={{ fontFamily: "'Nunito', sans-serif" }}>
      <Navbar />
      <main id="acasa">
        <Hero />
        <TrustStrip />
        <DespreNoi />
        <DeCeSunnyville />
        <EducatieExperienta />
        <Program />
        <Activitati />
        <Galerie />
        <Recenzii />
        <CtaFinal />
        <FAQ />
        <FormularVizita />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
