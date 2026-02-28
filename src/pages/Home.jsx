import Hero from "../component/Hero";
import Services from "../component/Services";
import Careers from "../component/Careers";
import About from "../component/About";
import Contact from "../component/Contact";

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <Careers />
      <Contact />
    </>
  );
}

export default Home;
