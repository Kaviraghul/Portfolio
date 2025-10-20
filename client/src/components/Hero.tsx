import profilePhoto from "@/assets/profile-photo.jpg";
import { Download, Phone } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 px-6 overflow-hidden bg-gradient-to-br from-background via-background to-secondary/30">
      {/* Decorative Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm">
              Frontend Developer
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Kavi Raghul
            </h1>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
              Experienced frontend developer passionate about creating exceptional digital experiences. 
              Currently at Hexaware Technologies with 3+ years of startup experience.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="btn-primary px-6 py-3 rounded-full font-medium flex items-center gap-2">
                <Download size={18} />
                Download CV
              </button>
              <a 
                href="#contact"
                className="px-6 py-3 rounded-full border border-border hover:bg-muted transition-colors font-medium flex items-center gap-2"
              >
                <Phone size={18} />
                Contact
              </a>
            </div>

            {/* Quick Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-primary">3+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">20+</div>
                <div className="text-sm text-muted-foreground">Projects Done</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">3</div>
                <div className="text-sm text-muted-foreground">Startups</div>
              </div>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="relative">
            <div className="relative max-w-md mx-auto">
              {/* Background Shape */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl" />
              
              {/* Profile Photo */}
              <div className="relative card-elevated rounded-3xl overflow-hidden">
                <img 
                  src={profilePhoto} 
                  alt="Kavi Raghul - Frontend Developer" 
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Floating Info Cards */}
              <div className="absolute -bottom-6 -left-6 card-elevated rounded-2xl p-4 bg-card shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-2xl">💼</span>
                  </div>
                  <div>
                    <div className="font-semibold">Hexaware Tech</div>
                    <div className="text-sm text-muted-foreground">Current Role</div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 card-elevated rounded-2xl p-4 bg-card shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-2xl">🚀</span>
                  </div>
                  <div>
                    <div className="font-semibold">Available</div>
                    <div className="text-sm text-muted-foreground">For Projects</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
