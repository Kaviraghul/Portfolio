import { Code2, Palette, Smartphone, Zap } from "lucide-react";

const Services = () => {

  const services = [
    {
      icon: Code2,
      title: "Web Development",
      description: "Building responsive, performant web applications using modern frameworks and best practices.",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Creating beautiful, intuitive user interfaces that enhance user experience and engagement.",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      icon: Smartphone,
      title: "Responsive Design",
      description: "Ensuring seamless experiences across all devices with mobile-first approach.",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Optimizing applications for speed, accessibility, and search engine visibility.",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
  ];

  return (
    <section id="services" className="relative py-24 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What I Do
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Specialized services to bring your digital vision to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="card-elevated rounded-2xl p-6 text-center group"
            >
              <div className={`w-16 h-16 rounded-2xl ${service.bgColor} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <service.icon className={`w-8 h-8 ${service.color}`} />
              </div>
              <h3 className="text-lg font-bold mb-3">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
