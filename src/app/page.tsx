import VideoIntro from "@/components/VideoIntro";
import Nav from "@/components/Nav";
import About from "@/components/About";
import Research from "@/components/Research";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Footer from "@/components/Footer";
import SectionDivider from "@/components/SectionDivider";

export default function Home() {
  return (
    <main>
      <Nav />
      <VideoIntro />
      <About />
      <SectionDivider />
      <Research />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Achievements />
      <Footer />
    </main>
  );
}
