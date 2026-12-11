import A from '@/components/sections/A';
import Navigation from '@/components/sections/Navigation';
import Start from '@/components/sections/Start';
import Course from '@/components/sections/Course';
import Races from '@/components/sections/Races';
import Crew from '@/components/sections/Crew';
import Kit from '@/components/sections/Kit';
import Orvalle from '@/components/sections/Orvalle';
import Editions from '@/components/sections/Editions';
import Entry from '@/components/sections/Entry';
import Trailday from '@/components/sections/Trailday';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <A />
      <Navigation />
      <main id="main">
        <Start />
        <Course />
        <Races />
        <Crew />
        <Kit />
        <Orvalle />
        <Editions />
        <Entry />
        <Trailday />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
