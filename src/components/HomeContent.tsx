import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import SitesSection from '@/components/SitesSection';
import PlaygroundSection from '@/components/PlaygroundSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

/**
 * Everything there is to read on the home page. It is also written into index.html at build time
 * (src/prerender.tsx), so it is there before, and without, any script or 3D.
 */
const HomeContent = ({ onExploreProjects }: { onExploreProjects?: () => void }) => (
  <>
    <Navigation />
    <main>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SitesSection />
      <PlaygroundSection onExploreProjects={onExploreProjects} />
      <ContactSection />
    </main>
    <Footer />
  </>
);

export default HomeContent;
