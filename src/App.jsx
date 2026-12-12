import React, { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PeopleSection } from './components/PeopleSection';
import { TimelineSection } from './components/TimelineSection';
import { ShowroomSection } from './components/ShowroomSection';
import { CustomerGallery } from './components/CustomerGallery';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PartnershipSection } from './components/PartnershipSection';
import { TechnologySection } from './components/TechnologySection';
import { LifestyleSection } from './components/LifestyleSection';
import { DigitalPresenceSection } from './components/DigitalPresenceSection';
import { CommunitySection } from './components/CommunitySection';
import { VisionSection } from './components/VisionSection';
import { ContactSection } from './components/ContactSection';
import { Lightbox } from './components/Lightbox';
import { BackToTopButton } from './components/BackToTopButton';

export default function App() {
  const [lightboxState, setLightboxState] = useState({
    items: [],
    index: null,
  });

  const openLightbox = useCallback((items, index = 0) => {
    setLightboxState({ items, index });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxState({ items: [], index: null });
  }, []);

  const prevImage = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev.items.length || prev.index === null) return prev;
      return {
        ...prev,
        index: (prev.index - 1 + prev.items.length) % prev.items.length,
      };
    });
  }, []);

  const nextImage = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev.items.length || prev.index === null) return prev;
      return {
        ...prev,
        index: (prev.index + 1) % prev.items.length,
      };
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <PeopleSection />
        <TimelineSection onOpenLightbox={openLightbox} />
        <ShowroomSection onOpenLightbox={openLightbox} />
        <CustomerGallery onOpenLightbox={openLightbox} />
        <TestimonialsSection onOpenLightbox={openLightbox} />
        <PartnershipSection onOpenLightbox={openLightbox} />
        <TechnologySection onOpenLightbox={openLightbox} />
        <LifestyleSection />
        <DigitalPresenceSection onOpenLightbox={openLightbox} />
        <CommunitySection onOpenLightbox={openLightbox} />
        <VisionSection />
        <ContactSection />
      </main>

      <BackToTopButton />

      <Lightbox
        items={lightboxState.items}
        currentIndex={lightboxState.index}
        onClose={closeLightbox}
        onPrev={prevImage}
        onNext={nextImage}
      />
    </MotionConfig>
  );
}
