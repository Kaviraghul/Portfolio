import { Calendar, ArrowRight } from "lucide-react";

const Blog = () => {

  const posts = [
    {
      title: "Building Modern Web Apps with React",
      excerpt: "Learn best practices for creating scalable React applications...",
      date: "Dec 15, 2024",
      category: "Development",
      readTime: "5 min read",
    },
    {
      title: "The Future of Frontend Development",
      excerpt: "Exploring emerging trends and technologies in web development...",
      date: "Dec 10, 2024",
      category: "Tech Trends",
      readTime: "7 min read",
    },
    {
      title: "Optimizing Web Performance",
      excerpt: "Practical tips for improving your website's speed and efficiency...",
      date: "Dec 5, 2024",
      category: "Performance",
      readTime: "6 min read",
    },
  ];

  return (
    <section id="blog" className="relative py-24 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Latest Updates
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Thoughts, tutorials, and insights about web development
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <article
              key={index}
              className="card-elevated rounded-2xl overflow-hidden group cursor-pointer"
            >
              {/* Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                <div className="text-6xl">📝</div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-primary font-semibold mb-3 uppercase tracking-wider">
                  {post.category}
                </div>

                <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar size={14} />
                    {post.date}
                  </div>
                  <button className="flex items-center gap-1 text-xs font-medium text-primary group-hover:gap-2 transition-all">
                    Read More
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
