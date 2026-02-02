import Hero from "../components/Hero";
import LogoMarquee from "../components/LogoMarquee";
import HowItWorks from "../components/HowItWorks";
import Benefits from "../components/Benefits";
import Criteria from "../components/Criteria";
import Culture from "../components/Culture";
import CVUploadForm from "../components/CVUploadForm";

export default function Home() {
  return (
    <main>
      <Hero />
      <LogoMarquee />
      <HowItWorks />
      <Benefits />
      <Criteria />
      <Culture />
      <CVUploadForm />
    </main>
  );
}
