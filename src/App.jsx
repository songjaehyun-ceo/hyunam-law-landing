import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import Categories from './components/Categories.jsx';
import WhyUs from './components/WhyUs.jsx';
import Lawyer from './components/Lawyer.jsx';
import Comparison from './components/Comparison.jsx';
import Scenarios from './components/Scenarios.jsx';
import Process from './components/Process.jsx';
import FAQ from './components/FAQ.jsx';
import BottomCTA from './components/BottomCTA.jsx';
import Footer from './components/Footer.jsx';

export const PHONE = '1577-0000';
export const KAKAO_URL = '#kakao-consult';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-paper-radial">
      <BackgroundDecor />
      <Header />
      <main className="pt-20 pb-32 sm:pb-28">
        <Hero />
        <Stats />
        <Categories />
        <WhyUs />
        <Lawyer />
        <Comparison />
        <Scenarios />
        <Process />
        <FAQ />
      </main>
      <Footer />
      <BottomCTA />
    </div>
  );
}

function BackgroundDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-40 left-1/2 h-[600px] w-[1200px] -translate-x-1/2 rounded-full bg-gold-500/[0.07] blur-3xl" />
      <div className="absolute top-1/3 -right-32 h-[400px] w-[400px] rounded-full bg-ink-800/[0.04] blur-3xl" />
      <div className="absolute bottom-0 left-0 h-[300px] w-[400px] rounded-full bg-gold-500/[0.04] blur-3xl" />
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(15,22,51,0.6) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
    </div>
  );
}
