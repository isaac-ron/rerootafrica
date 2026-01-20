import { ArrowRight } from 'lucide-react';

interface Story {
  id: number;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  readTime: string;
}

const stories: Story[] = [
  {
    id: 1,
    title: "The Revival of Traditional Textiles in Modern Fashion",
    category: "Culture",
    excerpt: "How contemporary African designers are reimagining ancestral weaving techniques for today's global market.",
    image: "https://images.unsplash.com/photo-1768212566108-4ce4f329e4d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Architecture as Identity: Building Tomorrow's Cities",
    category: "Innovation",
    excerpt: "Exploring how African architects are creating sustainable structures that honor cultural heritage while embracing modernity.",
    image: "https://images.unsplash.com/photo-1583100524290-599c9ac2bf21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    readTime: "7 min read",
  },
  {
    id: 3,
    title: "Oral Traditions in the Digital Age",
    category: "Heritage",
    excerpt: "Preserving the art of storytelling through innovative digital platforms that connect generations across the diaspora.",
    image: "https://images.unsplash.com/photo-1603703182693-51a19941fa59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800",
    readTime: "6 min read",
  },
];

export function CulturalStories() {
  return (
    <section className="py-20 lg:py-28" style={{ backgroundColor: '#FAF9F6' }}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl sm:text-5xl lg:text-6xl mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: '#4B3621',
            }}
          >
            Cultural Stories
          </h2>
          <p
            className="text-lg text-[#4B3621]/70 max-w-2xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Dive into compelling narratives that celebrate African heritage,
            creativity, and innovation
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stories.map((story) => (
            <article
              key={story.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span
                    className="inline-block bg-[#F5A623] text-[#4B3621] px-4 py-1 rounded-full text-sm"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {story.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3
                  className="text-2xl mb-3 text-[#4B3621] group-hover:text-[#F5A623] transition-colors"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {story.title}
                </h3>
                <p
                  className="text-[#4B3621]/70 mb-4 leading-relaxed"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {story.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className="text-sm text-[#4B3621]/60"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {story.readTime}
                  </span>
                  <button
                    className="inline-flex items-center gap-2 text-[#F5A623] hover:gap-3 transition-all"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button
            className="inline-flex items-center gap-3 bg-[#4B3621] hover:bg-[#5D4530] text-white px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <span>Explore All Stories</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
