import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Calendar, Eye, Heart, Share2, ArrowRight } from 'lucide-react';
import { useState } from 'react';

// Enhanced blog data with more images and content
const blogsData = [
  {
    id: '1',
    title: 'The Art of Mindful Retreats: Finding Peace in Nature',
    date: 'Feb 15, 2026',
    author: 'Sarah Johnson',
    views: '12.5K',
    likes: '3.2K',
    image: 'https://images.pexels.com/photos/3822647/pexels-photo-3822647.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Discover how nature-based retreats can transform your perspective on wellness.',
    content: `Mindfulness in nature has become increasingly important in our fast-paced world. This comprehensive guide explores how retreat centers are integrating mindful practices with natural environments to create transformative experiences.

From forest bathing to meditation by the lakes, wellness retreats are redefining what it means to truly disconnect and reconnect. Learn how these practices are backed by scientific research and are changing lives across the globe.

## Why Nature-Based Retreats Matter

In today's hyperconnected world, we spend an average of 7-8 hours daily glued to screens. Our nervous systems are constantly overstimulated, leading to burnout and anxiety. Nature-based retreats offer a proven antidote to this modern epidemic.

Research from the University of Michigan shows that just 20 minutes in nature can significantly reduce cortisol levels—the stress hormone. Our retreats are designed to maximize this effect through carefully curated natural settings and guided mindfulness practices.

## The Science Behind Forest Bathing

Forest bathing, or "Shinrin-yoku" as it's known in Japan, isn't about exercise. It's about immersing your senses in the forest environment. Studies have shown that forest bathing increases levels of natural killer cells in your immune system, which fight infections and diseases.

During our retreats, participants engage in slow walks through pristine forests, paying attention to the sights, sounds, and smells around them. This simple yet profound practice has been shown to lower blood pressure and heart rate, reduce stress and anxiety, and improve mood and mental clarity.

## Meditation by the Waters

Water has a unique therapeutic quality. The sound of flowing water, combined with negative ions in the air near water bodies, creates an ideal environment for deep meditation.

Our lakeside and riverside retreat locations have been specifically chosen for their natural acoustics and energetic qualities. Participants report profound shifts in consciousness and clarity during water-based meditation sessions.`,
    images: [
      'https://images.pexels.com/photos/3822647/pexels-photo-3822647.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3822630/pexels-photo-3822630.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2397409/pexels-photo-2397409.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '2',
    title: 'Corporate Wellness: Building Better Teams Through Retreats',
    date: 'Feb 10, 2026',
    author: 'Michael Chen',
    views: '8.7K',
    likes: '2.1K',
    image: 'https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'How companies are using wellness retreats to boost employee engagement.',
    content: `In today's hybrid work environment, corporate retreats have evolved beyond traditional team-building activities. They now focus on holistic wellness, mental health, and genuine connection.

This article explores case studies from leading companies that have implemented wellness retreats and the measurable impact on employee satisfaction, productivity, and retention rates.

## The ROI of Corporate Wellness

Companies investing in employee wellness see a direct return on investment. For every dollar spent on workplace wellness programs, companies save $4-6 in healthcare costs.

Beyond financial metrics, wellness retreats create stronger team bonds, reduced burnout, improved culture, enhanced productivity and creativity, and better mental health outcomes.

## Real Company Success Stories

A Fortune 500 tech company implemented quarterly wellness retreats 3 years ago. Their results show 45% reduction in burnout complaints, 32% improvement in employee engagement scores, 28% decrease in unplanned absences, and 18% increase in productivity.

Another multinational organization redesigned their retreat program around wellness. In the first year, employee satisfaction scores jumped from 6.2/10 to 8.1/10.

## Components of Effective Corporate Wellness Retreats

The most successful programs include: mindfulness and stress management sessions, physical activities (yoga, hiking, sports), nutrition workshops and healthy meals, team-building activities designed to strengthen bonds, mental health support and coaching, digital detox periods, and opportunities for genuine connection.`,
    images: [
      'https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3822647/pexels-photo-3822647.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3822630/pexels-photo-3822630.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2397409/pexels-photo-2397409.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '3',
    title: 'Yoga and Wellness: Ancient Practices Meet Modern Science',
    date: 'Feb 5, 2026',
    author: 'Dr. Priya Sharma',
    views: '15.3K',
    likes: '4.8K',
    image: 'https://images.pexels.com/photos/3822630/pexels-photo-3822630.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Exploring the integration of traditional yoga with modern wellness.',
    content: `Yoga has transcended its cultural origins to become a global wellness phenomenon. Our retreat centers are blending traditional Ayurvedic practices with modern wellness science.

Experience how combining ancient yogic wisdom with contemporary wellness techniques creates powerful transformations for both body and mind.

## The Ancient Art Meets Modern Medicine

Yoga, developed over 5,000 years ago, has been validated by modern science. Studies show that regular yoga practice increases flexibility and strength, improves balance and posture, reduces chronic pain, lowers blood pressure, decreases anxiety and depression, improves sleep quality, and enhances cognitive function.

## Our Integrated Approach

We combine traditional Hatha, Vinyasa, and Yin yoga practices with Ayurvedic principles, modern therapeutic techniques, nutritional science, mindfulness meditation, and breathwork (Pranayama).

## Transformation Through Yoga Retreats

Participants experience physical healing and rejuvenation, mental clarity and emotional balance, spiritual awakening, connection to ancient wisdom, lasting lifestyle changes, and deeper understanding of self.`,
    images: [
      'https://images.pexels.com/photos/3822630/pexels-photo-3822630.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3822647/pexels-photo-3822647.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2397409/pexels-photo-2397409.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '4',
    title: 'Destination Wellness: Exploring Oman\'s Retreat Paradise',
    date: 'Jan 28, 2026',
    author: 'James Williams',
    views: '9.2K',
    likes: '2.9K',
    image: 'https://images.pexels.com/photos/2397409/pexels-photo-2397409.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Why Oman is becoming the go-to destination for luxury wellness.',
    content: `Oman offers a unique blend of ancient traditions and modern luxury, making it an ideal destination for wellness retreats. Discover the stunning landscapes and world-class retreat facilities that make Oman special.

## Why Oman?

Oman combines stunning natural landscapes (mountains, deserts, beaches) with rich cultural heritage and history, world-class hospitality, perfect climate year-round, authentic experiences, luxury facilities, and spiritual energy of the region.

This makes it the perfect destination for holistic wellness retreats that combine relaxation with cultural immersion and adventure activities.`,
    images: [
      'https://images.pexels.com/photos/2397409/pexels-photo-2397409.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3822647/pexels-photo-3822647.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1051838/pexels-photo-1051838.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/3822630/pexels-photo-3822630.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  }
];

function SuggestedBlogsCard({ blog }) {
  return (
    <Link to={`/blogs/${blog.id}`}>
      <div className="group cursor-pointer">
        <div className="mb-3 h-24 rounded-lg overflow-hidden">
          <img 
            src={blog.image} 
            alt={blog.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <h4 className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-emerald-600 transition-colors">
          {blog.title}
        </h4>
        <p className="text-xs text-gray-500 mt-1">{blog.date}</p>
      </div>
    </Link>
  );
}

export default function BlogDetail() {
  const { id } = useParams();
  const blog = blogsData.find(b => b.id === id);
  const [liked, setLiked] = useState(false);

  if (!blog) {
    return (
      <div className="min-h-screen pt-28 flex items-center justify-center">
        <Navbar />
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Blog not found</h2>
          <Link to="/blogs" className="text-emerald-600 hover:text-emerald-700 mt-4 inline-block">
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  const suggestedBlogs = blogsData.filter(b => b.id !== id).slice(0, 5);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden bg-black">
        <img 
          src={blog.image} 
          alt={blog.title}
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{blog.title}</h1>
            <div className="flex items-center gap-6 text-gray-300 flex-wrap">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{blog.date}</span>
              </div>
              <div className="text-sm">By <span className="font-semibold">{blog.author}</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Article */}
            <div className="lg:col-span-2">
              {/* Article Stats */}
              <div className="flex items-center gap-6 mb-8 pb-8 border-b-2 border-gray-200 flex-wrap">
                <div className="flex items-center gap-2 text-gray-600">
                  <Eye className="w-5 h-5" />
                  <span className="text-sm font-semibold">{blog.views} Views</span>
                </div>
                <button 
                  onClick={() => setLiked(!liked)}
                  className={`flex items-center gap-2 text-sm font-semibold transition-all duration-300 ${
                    liked ? 'text-red-500' : 'text-gray-600 hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
                  <span>{liked ? parseInt(blog.likes) + 1 : blog.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 text-sm font-semibold transition-colors">
                  <Share2 className="w-5 h-5" />
                  <span>Share</span>
                </button>
              </div>

              {/* Article Images Gallery - 4 Images (BEFORE Content) */}
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Gallery</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {blog.images.map((img, idx) => (
                    <div key={idx} className="group rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                      <div className="relative h-64 overflow-hidden bg-gray-200">
                        <img 
                          src={img} 
                          alt={`Article image ${idx + 1}`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Article Content */}
              <article className="prose prose-lg max-w-none">
                <div className="text-gray-700 leading-relaxed mb-8 whitespace-pre-wrap">
                  {blog.content}
                </div>
              </article>

              {/* Key Takeaways */}
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg p-8 mb-12 border-l-4 border-emerald-600">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Key Takeaways:</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-600 font-bold text-lg mt-1">•</span>
                    <span>Nature-based wellness practices are backed by scientific research</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-600 font-bold text-lg mt-1">•</span>
                    <span>Corporate retreats provide measurable ROI and employee benefits</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-600 font-bold text-lg mt-1">•</span>
                    <span>Integrating ancient wisdom with modern science creates powerful results</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-emerald-600 font-bold text-lg mt-1">•</span>
                    <span>Destination retreats offer unique transformative experiences</span>
                  </li>
                </ul>
              </div>

              {/* Share and Navigate */}
              <div className="mt-12 pt-8 border-t-2 border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-gray-600">
                  <span className="font-semibold">Share this article:</span>
                  <div className="flex gap-3 mt-2">
                    <a href="#" className="p-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                      <span>f</span>
                    </a>
                    <a href="#" className="p-3 rounded-full bg-blue-400 text-white hover:bg-blue-500 transition-colors">
                      <span>𝕏</span>
                    </a>
                    <a href="#" className="p-3 rounded-full bg-pink-600 text-white hover:bg-pink-700 transition-colors">
                      <span>📌</span>
                    </a>
                  </div>
                </div>
                <Link to="/blogs" className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold">
                  Back to Blogs
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Sidebar - Suggested Blogs */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
                <h3 className="text-lg font-bold text-gray-900 mb-6">More on Wellness</h3>
                
                <div className="space-y-6">
                  {suggestedBlogs.map((suggestedBlog) => (
                    <SuggestedBlogsCard key={suggestedBlog.id} blog={suggestedBlog} />
                  ))}
                </div>

                {/* CTA */}
                <Link 
                  to="/blogs"
                  className="mt-6 inline-flex items-center justify-center w-full gap-2 px-4 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300"
                >
                  View All Blogs
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
