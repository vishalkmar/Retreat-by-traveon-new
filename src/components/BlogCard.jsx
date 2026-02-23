import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';

export default function BlogCard({ blog }) {
  return (
    <Link to={`/blogs/${blog.id}`}>
      <div className="h-full group cursor-pointer perspective">
        {/* 3D Card Container */}
        <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 h-full flex flex-col"
          style={{
            transformStyle: 'preserve-3d',
            transition: 'all 0.5s cubic-bezier(0.23, 1, 0.320, 1)'
          }}
        >
          {/* Image Section */}
          <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300">
            <img 
              src={blog.image} 
              alt={blog.title} 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Content Section */}
          <div className="p-6 flex flex-col flex-grow">
            {/* Date */}
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
              <Calendar className="w-4 h-4" />
              <span>{blog.date}</span>
            </div>

            {/* Title */}
            <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
              {blog.title}
            </h3>

            {/* Description */}
            <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-grow">
              {blog.description}
            </p>

            {/* Read More Button */}
            <button className="inline-flex items-center gap-2 text-emerald-600 font-semibold text-sm hover:gap-3 transition-all duration-300 mt-auto">
              Read Full
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
