import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import DeploySection from './components/DeploySection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="bg-black min-h-screen">
      <Header />
      <main>
        <Hero />
        <Features />
        <DeploySection />
      </main>
      <Footer />
    </div>
  );
}
