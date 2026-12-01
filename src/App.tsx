import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StorySection } from './components/StorySection';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { LocationAndReservationsSection } from './components/LocationAndReservationsSection';
import { Footer } from './components/Footer';
import { MobileWhatsAppBar } from './components/MobileWhatsAppBar';

export default function App() {
  const [preOrderNote, setPreOrderNote] = useState<string | undefined>(undefined);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <StorySection />
        <MenuSection onSelectPreOrder={(itemName) => setPreOrderNote(itemName)} />
        <GallerySection />
        <LocationAndReservationsSection preOrderNote={preOrderNote} />
      </main>
      <Footer />
      <MobileWhatsAppBar />
    </div>
  );
}
