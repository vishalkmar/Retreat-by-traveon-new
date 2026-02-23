import Navbar from '../components/Navbar';
import Hero from '../components/Hero';

import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import image33 from '../assets/images/image33.png';
import image30 from '../assets/images/image30.png';

export default function Blogs() {
  return (
    <>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <Link to="/blogs/blog1" className="block bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-200">
              <div className="h-56 sm:h-64 overflow-hidden">
                <img src={image33} alt="Blog 1" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Blog 1</h3>
                <p className="text-gray-600">A reflective piece on immersive wellness experiences.</p>
              </div>
            </Link>
            <Link to="/blogs/blog2" className="block bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-200">
              <div className="h-56 sm:h-64 overflow-hidden">
                <img src={image30} alt="Blog 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Blog 2</h3>
                <p className="text-gray-600">Highlights and reflections from recent retreats.</p>
              </div>
            </Link>
          </div>
        </div>

     
      <Footer />
  
    </>
  );
}
