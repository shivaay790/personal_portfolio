import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { devLog } from '@/lib/logger';

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'sites', label: 'My Sites' },
  { id: 'playground', label: 'Playground' },
  { id: 'contact', label: 'Contact' },
];

const Navigation = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (currentScrollY / scrollHeight) * 100;
      
      setScrollProgress(progress);
      setIsVisible(currentScrollY < lastScrollY || currentScrollY < 50);
      setLastScrollY(currentScrollY);
      devLog('nav', { currentScrollY, progress: Math.round(progress) });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      devLog('nav:scrollTo', id);
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const links = SECTIONS.map(({ id, label }) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={(e) => {
        e.preventDefault();
        scrollToSection(id);
      }}
      className="text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
    >
      {label}
    </a>
  )).concat(
    <Link key="consulting" to="/consulting" className="text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap">
      Consulting
    </Link>
  );

  return (
    <nav aria-label="Main" className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${
      isVisible ? 'translate-y-0' : '-translate-y-full'
    }`}>
      <div className="bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="font-display text-xl font-bold text-gradient">
              Shivaay
            </div>
            
            <div className="hidden md:flex space-x-8">{links}</div>

            <Button 
              onClick={() => scrollToSection('contact')}
              className="mr-20 bg-primary hover:bg-primary-dark glow-primary"
            >
              Get In Touch
            </Button>
          </div>
          <div className="md:hidden mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">{links}</div>
        </div>
      </div>
      
      {/* Progress Bar - sticky at top */}
      <div className="h-1 bg-background sticky top-0">
        <div 
          className="h-full bg-gradient-primary transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </nav>
  );
};

export default Navigation;