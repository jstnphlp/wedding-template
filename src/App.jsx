import { useRef, useState, useCallback } from 'react';
import { useFadeIn } from './hooks';

import SplashScreen from './components/SplashScreen';
import Hero from './components/Hero';
import Welcome from './components/Welcome';
import EventDetails from './components/EventDetails';
import Timeline from './components/Timeline';
import RSVP from './components/RSVP';
import Accommodations from './components/Accommodations';
import Attire from './components/Attire';
import Footer from './components/Footer';
import MobileFab from './components/MobileFab';

export default function App() {
  const appRef = useRef(null);
  const [showSplash, setShowSplash] = useState(true);
  useFadeIn(appRef);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
    document.body.style.overflow = '';
  }, []);

  // Lock scroll while splash is showing
  if (showSplash) {
    document.body.style.overflow = 'hidden';
  }

  return (
    <div ref={appRef}>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <Hero />
      <Welcome />
      <EventDetails />
      <Timeline />
      <RSVP />
      <Accommodations />
      <Attire />
      <Footer />
      <MobileFab />
    </div>
  );
}
