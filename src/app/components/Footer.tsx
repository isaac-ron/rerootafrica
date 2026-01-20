import { Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';
import logoImage from '@/assets/logo.svg';

export function Footer() {
  return (
    <footer className="bg-[#4B3621] text-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <img
              src={logoImage}
              alt="ReRoot Africa Logo"
              className="h-16 w-auto mb-4"
            />
            <p
              className="text-white/70 mb-6 max-w-md"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              A cultural organization and media hub dedicated to reconnecting
              narratives and celebrating African heritage across the diaspora.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F5A623] flex items-center justify-center transition-all duration-300 group"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-white group-hover:text-[#4B3621]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F5A623] flex items-center justify-center transition-all duration-300 group"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-white group-hover:text-[#4B3621]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F5A623] flex items-center justify-center transition-all duration-300 group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-white group-hover:text-[#4B3621]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F5A623] flex items-center justify-center transition-all duration-300 group"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5 text-white group-hover:text-[#4B3621]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F5A623] flex items-center justify-center transition-all duration-300 group"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-white group-hover:text-[#4B3621]" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-lg text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3" style={{ fontFamily: "'Inter', sans-serif" }}>
              <li>
                <a
                  href="#"
                  className="text-white/70 hover:text-[#F5A623] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white/70 hover:text-[#F5A623] transition-colors"
                >
                  Podcast
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white/70 hover:text-[#F5A623] transition-colors"
                >
                  Stories
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white/70 hover:text-[#F5A623] transition-colors"
                >
                  Community
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-lg text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Contact
            </h4>
            <ul className="space-y-3" style={{ fontFamily: "'Inter', sans-serif" }}>
              <li>
                <a
                  href="#"
                  className="text-white/70 hover:text-[#F5A623] transition-colors"
                >
                  Support
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white/70 hover:text-[#F5A623] transition-colors"
                >
                  Partnerships
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white/70 hover:text-[#F5A623] transition-colors"
                >
                  Advertise
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white/70 hover:text-[#F5A623] transition-colors"
                >
                  Press Kit
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p
              className="text-white/60 text-sm text-center sm:text-left"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              © 2026 ReRoot Africa. All rights reserved.
            </p>
            <div
              className="flex items-center gap-6 text-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <a href="#" className="text-white/60 hover:text-[#F5A623] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-white/60 hover:text-[#F5A623] transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}