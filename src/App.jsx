import { useRef } from 'react';
import { useFadeIn } from './hooks';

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
  useFadeIn(appRef);

  return (
    <div ref={appRef}>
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
