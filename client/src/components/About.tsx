import profilePhoto from "@/assets/profile-photo.jpg";
import { MapPin, Phone, Mail, Award } from "lucide-react";

const About = () => {

  const info = [
    { icon: Phone, label: "Phone", value: "+123-456-7890" },
    { icon: Mail, label: "Email", value: "kaviraghul15127@gmail.com" },
    { icon: MapPin, label: "Location", value: "India" },
    { icon: Award, label: "Experience", value: "3+ Years" },
  ];

  return (
    <section id="about" className="relative py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About Me
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Image */}
          <div className="card-elevated rounded-3xl overflow-hidden max-w-md mx-auto lg:mx-0">
            <img 
              src={profilePhoto} 
              alt="About Kavi Raghul" 
              className="w-full h-auto object-cover"
            />
            
            {/* Info Grid */}
            <div className="p-6 bg-card grid grid-cols-2 gap-4">
              {info.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">{item.label}</div>
                    <div className="text-sm font-medium">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Frontend Developer & UI Specialist</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm a passionate frontend developer with over 3 years of experience building 
                exceptional web applications. My journey includes working with 3 different 
                startups, where I learned to adapt quickly, solve complex problems, and 
                deliver high-quality solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Currently, I'm contributing to innovative projects at Hexaware Technologies, 
                specializing in React, TypeScript, and modern web technologies. I believe in 
                writing clean, maintainable code and creating user experiences that delight.
              </p>
            </div>

            {/* Skills Progress Bars */}
            <div className="space-y-4 pt-4">
              <h4 className="font-semibold text-lg">My Expertise Area</h4>
              
              {[
                { skill: "React & TypeScript", level: 95 },
                { skill: "UI/UX Design", level: 88 },
                { skill: "Web Development", level: 92 },
                { skill: "Backend Integration", level: 85 },
              ].map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">{item.skill}</span>
                    <span className="text-sm text-muted-foreground">{item.level}%</span>
                  </div>
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className="progress-bar h-full"
                      style={{ width: `${item.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
