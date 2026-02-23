import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import BlogCard from '../components/BlogCard';
import Subscribe from '../components/Subscribe';

// Mock blog data
const blogsData = [
  {
    id: '1',
    title: 'The Art of Mindful Retreats: Finding Peace in Nature',
    date: 'Feb 15, 2026',
    image: 'https://images.pexels.com/photos/3822647/pexels-photo-3822647.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Discover how nature-based retreats can transform your perspective on wellness and mental clarity.'
  },
  {
    id: '2',
    title: 'Corporate Wellness: Building Better Teams Through Retreats',
    date: 'Feb 10, 2026',
    image: 'https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'How companies are using wellness retreats to boost employee engagement and productivity.'
  },
  {
    id: '3',
    title: 'Yoga and Wellness: Ancient Practices Meet Modern Science',
    date: 'Feb 5, 2026',
    image: 'https://images.pexels.com/photos/3822630/pexels-photo-3822630.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Exploring the integration of traditional yoga with modern wellness techniques.'
  },
  {
    id: '4',
    title: 'Destination Wellness: Exploring Oman\'s Retreat Paradise',
    date: 'Jan 28, 2026',
    image: 'https://images.pexels.com/photos/2397409/pexels-photo-2397409.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Why Oman is becoming the go-to destination for luxury wellness experiences.'
  },
  {
    id: '5',
    title: 'Mental Health and Community Retreats',
    date: 'Jan 20, 2026',
    image: 'https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Building stronger communities through shared wellness experiences and connections.'
  },
  {
    id: '6',
    title: 'Nutrition and Wellness: Eating Your Way to Health',
    date: 'Jan 15, 2026',
    image: 'https://images.pexels.com/photos/3822647/pexels-photo-3822647.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Understanding the critical role of nutrition in holistic wellness journeys.'
  },
  {
    id: '7',
    title: 'The Science Behind Wellness Retreats',
    date: 'Jan 10, 2026',
    image: 'https://images.pexels.com/photos/3822630/pexels-photo-3822630.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Research-backed insights into how retreats positively impact mental and physical health.'
  },
  {
    id: '8',
    title: 'Solo Travel for Self-Discovery: Retreat Alone',
    date: 'Jan 5, 2026',
    image: 'https://images.pexels.com/photos/2397409/pexels-photo-2397409.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'The transformative power of solo wellness retreats for personal growth.'
  },
  {
    id: '9',
    title: 'Ayurveda and Traditional Healing',
    date: 'Dec 28, 2025',
    image: 'https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Discovering ancient Ayurvedic practices in modern wellness retreats.'
  },
  {
    id: '10',
    title: 'Meditation Retreats: Finding Inner Peace',
    date: 'Dec 20, 2025',
    image: 'https://images.pexels.com/photos/3822647/pexels-photo-3822647.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'How meditation practices can transform your daily life and well-being.'
  },
  {
    id: '11',
    title: 'Adventure and Wellness: Active Retreats',
    date: 'Dec 15, 2025',
    image: 'https://images.pexels.com/photos/3822630/pexels-photo-3822630.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Combining adventure activities with wellness for unforgettable experiences.'
  },
  {
    id: '12',
    title: 'Retreats for Couples: Reconnect and Rekindle',
    date: 'Dec 10, 2025',
    image: 'https://images.pexels.com/photos/2397409/pexels-photo-2397409.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Special wellness retreats designed to strengthen relationships and connections.'
  }
];

export default function Blogs() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero
        titleOverride={(
          <span style={{ fontFamily: 'Cormorant, serif', fontWeight: 600, fontStyle: 'italic', fontSize: '80px', lineHeight: '68px', letterSpacing: '-3%', textTransform: 'capitalize', display: 'inline-block' }}>
            Blogs
          </span>
        )}
        subtitleOverride={
          'Read our latest articles and stories from wellness and retreat experiences.'
        }
        showBadge={false}
      />

      {/* Blog Cards Grid */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Wellness Insights & Stories
            </h2>
            <p className="text-lg text-gray-600">
              Explore expert articles, wellness tips, and personal stories from our retreat community
            </p>
          </div>

          {/* 3-Column Grid with 12 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogsData.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-16">
            <button className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105">
              Load More Articles
              <span>→</span>
            </button>
          </div>
        </div>
      </section>

      <Subscribe />
      <Footer />
    </div>
  );
}
