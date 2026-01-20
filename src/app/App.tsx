import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useRef } from 'react';
import { Navigation } from '@/app/components/Navigation';
import { Footer } from '@/app/components/Footer';
import { HomePage } from '@/app/pages/HomePage';
import { AboutPage } from '@/app/pages/AboutPage';

function HomePageWithNav() {
  const mediaHubRef = useRef<HTMLDivElement>(null);

  const scrollToMediaHub = () => {
    mediaHubRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Navigation onWatchPodcast={scrollToMediaHub} />
      <HomePage mediaHubRef={mediaHubRef} />
      <Footer />
    </>
  );
}

function AboutPageWithNav() {
  return (
    <>
      <Navigation />
      <AboutPage />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen" style={{ backgroundColor: '#FAF9F6' }}>
        <Routes>
          <Route path="/" element={<HomePageWithNav />} />
          <Route path="/about" element={<AboutPageWithNav />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
