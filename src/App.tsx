import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { GoldDivider } from './components/GoldDivider';
import { GuestExperienceSection } from './components/GuestExperienceSection';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';
import { NearbyAttractionsSection } from './components/NearbyAttractionsSection';
import { RoomsSection } from './components/RoomsSection';
import { LanguageProvider } from './context/LanguageContext';

function HotelWebsiteContent() {
  const [selectedRoomRequest, setSelectedRoomRequest] = useState<{
    title: string;
    timestamp: number;
  } | null>(null);

  const handleEnquireRoom = (roomTitle: string) => {
    setSelectedRoomRequest({ title: roomTitle, timestamp: Date.now() });
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      const nameInput = document.getElementById('enquiry-name');
      nameInput?.focus();
    }, 450);
  };

  return (
    <div className="min-h-screen bg-[#060913] text-[#F5F1E8]">
      <Navbar />

      <main>
        <HeroSection />
        <GoldDivider variant="dark" />
        <AboutSection />
        <GoldDivider variant="light" />
        <RoomsSection onEnquireRoom={handleEnquireRoom} />
        <GoldDivider variant="dark" />
        <AmenitiesSection />
        <GoldDivider variant="dark" />
        <GuestExperienceSection />
        <GoldDivider variant="dark" />
        <GallerySection />
        <GoldDivider variant="dark" />
        <NearbyAttractionsSection />
        <GoldDivider variant="light" />
        <LocationSection />
        <GoldDivider variant="dark" />
        <ContactSection selectedRoomRequest={selectedRoomRequest} />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <HotelWebsiteContent />
    </LanguageProvider>
  );
}
