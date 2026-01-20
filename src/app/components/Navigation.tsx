import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoImage from '@/assets/logo.svg';

interface NavigationProps {
  onWatchPodcast?: () => void;
}

export function Navigation({ onWatchPodcast }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#4B3621] shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center hover:opacity-90 transition-opacity"
          >
            <img 
              src={logoImage} 
              alt="ReRoot Africa Logo" 
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/about"
              className={`text-white/90 hover:text-[#F5A623] transition-colors ${
                location.pathname === '/about' ? 'text-[#F5A623]' : ''
              }`}
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              About
            </Link>
            <Link
              to="/"
              className={`text-white/90 hover:text-[#F5A623] transition-colors ${
                location.pathname === '/' ? 'text-[#F5A623]' : ''
              }`}
              style={{ fontFamily: "'Inter', sans-serif" }}
              onClick={(e) => {
                if (location.pathname === '/' && onWatchPodcast) {
                  e.preventDefault();
                  onWatchPodcast();
                }
              }}
            >
              Podcast
            </Link>
            <a
              href="#"
              className="text-white/90 hover:text-[#F5A623] transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Stories
            </a>
            <a
              href="#"
              className="text-white/90 hover:text-[#F5A623] transition-colors"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Community
            </a>
            {location.pathname === '/' && onWatchPodcast && (
              <button
                onClick={onWatchPodcast}
                className="bg-[#F5A623] hover:bg-[#E09515] text-[#4B3621] px-6 py-2 rounded-full transition-all duration-300"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Watch Now
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-6 border-t border-white/10">
            <div className="flex flex-col gap-4">
              <Link
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-white/90 hover:text-[#F5A623] transition-colors py-2 ${
                  location.pathname === '/about' ? 'text-[#F5A623]' : ''
                }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                About
              </Link>
              <Link
                to="/"
                onClick={() => {
                  if (location.pathname === '/' && onWatchPodcast) {
                    onWatchPodcast();
                  }
                  setIsMobileMenuOpen(false);
                }}
                className={`text-white/90 hover:text-[#F5A623] transition-colors py-2 ${
                  location.pathname === '/' ? 'text-[#F5A623]' : ''
                }`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Podcast
              </Link>
              <a
                href="#"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white/90 hover:text-[#F5A623] transition-colors py-2"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Stories
              </a>
              <a
                href="#"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white/90 hover:text-[#F5A623] transition-colors py-2"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Community
              </a>
              {location.pathname === '/' && onWatchPodcast && (
                <button
                  onClick={() => {
                    onWatchPodcast();
                    setIsMobileMenuOpen(false);
                  }}
                  className="bg-[#F5A623] hover:bg-[#E09515] text-[#4B3621] px-6 py-3 rounded-full transition-all duration-300 mt-2"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Watch Now
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}