import { Users, Target, Heart, Globe } from 'lucide-react';
import logoImage from '@/assets/logo.svg';

const founders = [
  {
    id: 1,
    name: "Dr. Amara Okonkwo",
    role: "Founder & CEO",
    bio: "A cultural anthropologist with over 15 years of experience documenting African heritage. Dr. Okonkwo founded ReRoot Africa to create a platform that bridges traditional storytelling with modern digital media.",
    image: "https://images.unsplash.com/photo-1687422808311-a776f467a468?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  },
  {
    id: 2,
    name: "Kwame Asante",
    role: "Co-Founder & Creative Director",
    bio: "An award-winning filmmaker and multimedia artist passionate about African narratives. Kwame brings his expertise in visual storytelling to craft compelling content that resonates across generations.",
    image: "https://images.unsplash.com/photo-1670881391783-9c55ba592f93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
  },
];

const activities = [
  {
    id: 1,
    icon: Users,
    title: "Community Building",
    description: "We create spaces for dialogue and connection across the African diaspora, fostering meaningful relationships and cultural exchange.",
    color: "#F5A623",
  },
  {
    id: 2,
    icon: Target,
    title: "Content Creation",
    description: "Our podcast and multimedia content showcases diverse African voices, from traditional wisdom keepers to contemporary innovators.",
    color: "#F5A623",
  },
  {
    id: 3,
    icon: Heart,
    title: "Cultural Preservation",
    description: "We document and archive cultural practices, oral histories, and traditional knowledge for future generations.",
    color: "#F5A623",
  },
  {
    id: 4,
    icon: Globe,
    title: "Global Partnerships",
    description: "Collaborating with cultural organizations worldwide to amplify African stories and create meaningful impact.",
    color: "#F5A623",
  },
];

export function AboutPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FAF9F6' }}>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <pattern id="about-roots" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
              <path
                d="M100,20 Q120,40 100,60 T100,100 M100,20 Q80,40 100,60 M100,60 Q120,80 100,100 M100,60 Q80,80 100,100"
                stroke="#F5A623"
                strokeWidth="1"
                fill="none"
                opacity="0.3"
              />
            </pattern>
            <rect width="100%" height="100%" fill="url(#about-roots)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <img 
            src={logoImage} 
            alt="ReRoot Africa Logo" 
            className="h-24 w-auto mx-auto mb-8 opacity-90"
          />
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl mb-6"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: '#4B3621',
            }}
          >
            About <span className="text-[#F5A623]">ReRoot Africa</span>
          </h1>
          <p
            className="text-xl sm:text-2xl text-[#4B3621]/80 max-w-4xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            We are a cultural organization and media hub dedicated to reconnecting narratives,
            celebrating African heritage, and building bridges between tradition and innovation.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#4B3621]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2
                className="text-4xl text-[#F5A623] mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Our Mission
              </h2>
              <p
                className="text-lg text-white/90 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                To create a dynamic platform that honors African heritage while empowering contemporary voices. We bridge the gap between generations, geographies, and cultures through authentic storytelling and meaningful dialogue.
              </p>
            </div>
            <div>
              <h2
                className="text-4xl text-[#F5A623] mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Our Vision
              </h2>
              <p
                className="text-lg text-white/90 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                A world where African narratives are celebrated, preserved, and shared globally. Where every story strengthens our collective identity and inspires future generations to embrace their roots while reaching for the stars.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-20 lg:py-28" style={{ backgroundColor: '#FAF9F6' }}>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-16">
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: '#4B3621',
              }}
            >
              Meet Our Founders
            </h2>
            <p
              className="text-lg text-[#4B3621]/70 max-w-2xl mx-auto"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              The visionaries behind ReRoot Africa
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {founders.map((founder) => (
              <div
                key={founder.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3
                    className="text-2xl text-[#4B3621] mb-2"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {founder.name}
                  </h3>
                  <p
                    className="text-[#F5A623] mb-4"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {founder.role}
                  </p>
                  <p
                    className="text-[#4B3621]/70 leading-relaxed"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {founder.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-[#4B3621] to-[#5D4530]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-16">
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              What We Do
            </h2>
            <p
              className="text-lg text-white/80 max-w-2xl mx-auto"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Our core activities and organizational initiatives
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:-translate-y-2 border border-white/10"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                  style={{ backgroundColor: activity.color }}
                >
                  <activity.icon className="w-8 h-8 text-[#4B3621]" />
                </div>
                <h3
                  className="text-2xl text-white mb-4"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {activity.title}
                </h3>
                <p
                  className="text-white/80 leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {activity.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Impact */}
      <section className="py-20" style={{ backgroundColor: '#FAF9F6' }}>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="text-4xl sm:text-5xl mb-6"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: '#4B3621',
                }}
              >
                Our Community Impact
              </h2>
              <p
                className="text-lg text-[#4B3621]/80 mb-6 leading-relaxed"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Since our founding, ReRoot Africa has grown into a vibrant community of storytellers,
                culture bearers, and changemakers across 54 countries. Together, we're preserving
                heritage and shaping the future.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full bg-[#F5A623]" />
                  <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[#4B3621]">
                    <span className="font-semibold">500+</span> stories documented and shared
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full bg-[#F5A623]" />
                  <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[#4B3621]">
                    <span className="font-semibold">100K+</span> community members worldwide
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full bg-[#F5A623]" />
                  <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-[#4B3621]">
                    <span className="font-semibold">200+</span> podcast episodes produced
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1761666520005-3ffcf13e74c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Community gathering"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
