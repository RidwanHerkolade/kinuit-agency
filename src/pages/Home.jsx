import Hero from '../components/Hero/Hero';
import Metrics from '../components/Metrics/Metrics';
import Portfolio from '../components/sections/Portfolio';
import Process from '../components/Process/Process';
import CTA from '../components/CTA/CTA';
const Home = () => {
  return (
    <main>
      <Hero />
      <Metrics />
      <Portfolio />
      <Process />
      <CTA />
    </main>
  );
};

export default Home;
