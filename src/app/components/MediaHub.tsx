import { Play, Clock } from 'lucide-react';

interface Episode {
  id: number;
  title: string;
  guest: string;
  duration: string;
  thumbnail: string;
}

const recentEpisodes: Episode[] = [
  {
    id: 1,
    title: "Heritage & Innovation",
    guest: "Dr. Amara Okonkwo",
    duration: "42:15",
    thumbnail: "https://images.unsplash.com/photo-1603703182693-51a19941fa59?w=300",
  },
  {
    id: 2,
    title: "Music as Cultural Bridge",
    guest: "Kwame Asante",
    duration: "38:20",
    thumbnail: "https://images.unsplash.com/photo-1768212566108-4ce4f329e4d2?w=300",
  },
  {
    id: 3,
    title: "Architecture & Identity",
    guest: "Zainab Mohammed",
    duration: "45:30",
    thumbnail: "https://images.unsplash.com/photo-1583100524290-599c9ac2bf21?w=300",
  },
];

export function MediaHub() {
  return (
    <section className="bg-[#4B3621] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-12">
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            The Media Hub
          </h2>
          <p
            className="text-lg text-white/80 max-w-2xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Intimate conversations with thought leaders, creatives, and changemakers
            across the African diaspora
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Featured Video Player */}
          <div className="lg:col-span-2">
            <div className="relative aspect-video bg-[#2A1F14] rounded-2xl overflow-hidden group shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1603703182693-51a19941fa59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwYXJ0JTIwdHJhZGl0aW9uYWx8ZW58MXx8fHwxNzY4OTAzODkxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Featured episode"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4B3621]/90 via-transparent to-transparent" />
              
              {/* Play Button Overlay */}
              <button className="absolute inset-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                <div className="w-20 h-20 bg-[#F5A623] rounded-full flex items-center justify-center shadow-xl">
                  <Play className="w-10 h-10 text-[#4B3621] fill-current ml-1" />
                </div>
              </button>

              {/* Episode Info */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3
                  className="text-2xl text-white mb-2"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Heritage & Innovation
                </h3>
                <p
                  className="text-white/90 mb-2"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  A conversation with Dr. Amara Okonkwo
                </p>
                <div className="flex items-center gap-2 text-[#F5A623]">
                  <Clock className="w-4 h-4" />
                  <span style={{ fontFamily: "'Inter', sans-serif" }}>42:15</span>
                </div>
              </div>
            </div>
          </div>

          {/* Playlist */}
          <div>
            <h3
              className="text-2xl text-white mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Recent Conversations
            </h3>
            <div className="space-y-4">
              {recentEpisodes.map((episode) => (
                <button
                  key={episode.id}
                  className="w-full group bg-[#5D4530] hover:bg-[#6D5540] rounded-xl p-4 transition-all duration-300 text-left"
                >
                  <div className="flex gap-4">
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={episode.thumbnail}
                        alt={episode.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-[#4B3621]/40 group-hover:bg-[#4B3621]/20 transition-colors flex items-center justify-center">
                        <Play className="w-6 h-6 text-white fill-current" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4
                        className="text-white mb-1 truncate"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {episode.title}
                      </h4>
                      <p
                        className="text-sm text-white/70 mb-2 truncate"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {episode.guest}
                      </p>
                      <div className="flex items-center gap-1 text-xs text-[#F5A623]">
                        <Clock className="w-3 h-3" />
                        <span style={{ fontFamily: "'Inter', sans-serif" }}>
                          {episode.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <button
              className="w-full mt-6 py-3 border-2 border-[#F5A623] text-[#F5A623] hover:bg-[#F5A623] hover:text-[#4B3621] rounded-xl transition-all duration-300"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              View All Episodes
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
