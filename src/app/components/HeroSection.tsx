import { Play } from 'lucide-react';

interface HeroSectionProps {
  onWatchPodcast: () => void;
}

export function HeroSection({ onWatchPodcast }: HeroSectionProps) {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1732027198030-d9ead6d14d4f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwbGFuZHNjYXBlJTIwY3VsdHVyZXxlbnwxfHx8fDE3Njg5MDM4OTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="African landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#4B3621]/90 via-[#4B3621]/70 to-[#4B3621]/50" />
      </div>

      {/* Subtle Root Pattern Overlay */}
      <div className="absolute inset-0 z-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <pattern id="roots" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
            <path
              d="M100,20 Q120,40 100,60 T100,100 M100,20 Q80,40 100,60 M100,60 Q120,80 100,100 M100,60 Q80,80 100,100"
              stroke="#F5A623"
              strokeWidth="1"
              fill="none"
              opacity="0.3"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#roots)" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <h1 
          className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl mb-6 text-white tracking-tight"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Reconnecting Narratives,
          <br />
          <span className="text-[#F5A623]">Rooting Culture</span>
        </h1>
        <p 
          className="text-xl sm:text-2xl text-white/90 mb-12 max-w-3xl mx-auto"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          A media hub celebrating African heritage, stories, and contemporary voices
        </p>
        <button
          onClick={onWatchPodcast}
          className="group inline-flex items-center gap-3 bg-[#F5A623] hover:bg-[#E09515] text-[#4B3621] px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          <Play className="w-6 h-6 fill-current" />
          <span className="text-lg font-semibold">Watch the Podcast</span>
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-2 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}
