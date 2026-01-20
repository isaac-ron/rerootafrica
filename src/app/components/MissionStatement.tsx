import logoImage from '@/assets/logo.svg';

export function MissionStatement() {
  return (
    <section className="relative py-32 lg:py-40 overflow-hidden" style={{ backgroundColor: '#FAF9F6' }}>
      {/* Radiating Lines Background Pattern */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" width="1200" height="1200" viewBox="0 0 1200 1200" xmlns="http://www.w3.org/2000/svg">
          <g stroke="#F5A623" strokeWidth="2" fill="none">
            <line x1="600" y1="600" x2="600" y2="0" />
            <line x1="600" y1="600" x2="800" y2="100" />
            <line x1="600" y1="600" x2="1000" y2="200" />
            <line x1="600" y1="600" x2="1100" y2="400" />
            <line x1="600" y1="600" x2="1200" y2="600" />
            <line x1="600" y1="600" x2="1100" y2="800" />
            <line x1="600" y1="600" x2="1000" y2="1000" />
            <line x1="600" y1="600" x2="800" y2="1100" />
            <line x1="600" y1="600" x2="600" y2="1200" />
            <line x1="600" y1="600" x2="400" y2="1100" />
            <line x1="600" y1="600" x2="200" y2="1000" />
            <line x1="600" y1="600" x2="100" y2="800" />
            <line x1="600" y1="600" x2="0" y2="600" />
            <line x1="600" y1="600" x2="100" y2="400" />
            <line x1="600" y1="600" x2="200" y2="200" />
            <line x1="600" y1="600" x2="400" y2="100" />
          </g>
          <circle cx="600" cy="600" r="50" stroke="#F5A623" strokeWidth="3" />
          <circle cx="600" cy="600" r="150" stroke="#F5A623" strokeWidth="2" opacity="0.6" />
          <circle cx="600" cy="600" r="250" stroke="#F5A623" strokeWidth="2" opacity="0.4" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <div className="mb-12">
          <div className="inline-block mb-8">
            <img 
              src={logoImage} 
              alt="ReRoot Africa Logo" 
              className="h-24 w-auto mx-auto opacity-90"
            />
          </div>
        </div>

        <h2
          className="text-5xl sm:text-6xl lg:text-7xl mb-8"
          style={{ 
            fontFamily: "'Playfair Display', serif",
            color: '#4B3621',
          }}
        >
          We bridge the gap between{' '}
          <span className="text-[#F5A623]">heritage</span>
          {' '}and the{' '}
          <span className="text-[#F5A623]">future</span>
        </h2>

        <p
          className="text-xl sm:text-2xl text-[#4B3621]/80 max-w-3xl mx-auto leading-relaxed"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          ReRoot Africa is a platform where stories are told, culture is celebrated,
          and connections are made. We honor the past while building a vibrant,
          interconnected future.
        </p>

        <div className="mt-16 grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-5xl text-[#F5A623] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              500+
            </div>
            <div className="text-[#4B3621]/70" style={{ fontFamily: "'Inter', sans-serif" }}>
              Stories Shared
            </div>
          </div>
          <div className="text-center">
            <div className="text-5xl text-[#F5A623] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              54
            </div>
            <div className="text-[#4B3621]/70" style={{ fontFamily: "'Inter', sans-serif" }}>
              Countries Represented
            </div>
          </div>
          <div className="text-center">
            <div className="text-5xl text-[#F5A623] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              100K+
            </div>
            <div className="text-[#4B3621]/70" style={{ fontFamily: "'Inter', sans-serif" }}>
              Community Members
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}