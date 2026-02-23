import { Calendar, Clock, ArrowRight } from "lucide-react";
import { images } from "../config/images";

export default function Blog() {
  const articles = [
    {
      image: images.blog[0],
      category: "Wellness",
      title: "10 Morning Rituals for Inner Peace",
      excerpt:
        "Discover simple yet powerful morning practices that can transform your day and bring lasting tranquility.",
      date: "March 15, 2024",
      readTime: "5 min read",
    },
    {
      image: images.blog[1],
      category: "Yoga",
      title: "The Benefits of Daily Yoga Practice",
      excerpt:
        "Learn how a consistent yoga practice can improve your physical health, mental clarity, and emotional balance.",
      date: "March 12, 2024",
      readTime: "7 min read",
    },
    {
      image: images.blog[2],
      category: "Nature",
      title: "Forest Bathing: Nature’s Therapy",
      excerpt:
        "Explore the Japanese practice of Shinrin-yoku and its profound effects on stress reduction and well-being.",
      date: "March 10, 2024",
      readTime: "6 min read",
    },
  ];

  return (
    <section id="blogs" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-extrabold text-gray-900">
            Latest from Our Blog
          </h2>
          <p className="text-lg text-gray-600">
            Insights and inspiration for your wellness journey
          </p>
        </div>

        {/* Blog cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {articles.map((article, index) => (
            <article
              key={index}
              className="group overflow-hidden rounded-xl bg-white shadow-md transition-shadow duration-300 hover:shadow-xl"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <span className="mb-3 inline-block rounded-full bg-teal-100 px-3 py-1 text-sm font-medium text-teal-700">
                  {article.category}
                </span>

                <h3 className="mb-3 text-xl font-bold text-gray-900 transition-colors group-hover:text-teal-600">
                  {article.title}
                </h3>

                <p className="mb-4 leading-relaxed text-gray-600">
                  {article.excerpt}
                </p>

                <div className="mb-4 flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <button className="flex items-center gap-2 font-semibold text-teal-600 transition-all hover:gap-3">
                  Read More
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
