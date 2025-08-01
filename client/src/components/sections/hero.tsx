import { ChevronDown } from "lucide-react";

export default function Hero() {
  const handleScrollToAbout = () => {
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToContact = () => {
    const contactSection = document.querySelector("#contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen navy-gradient flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 bg-pattern opacity-20"></div>
      
      {/* Floating Background Elements */}
      <div className="absolute inset-0 opacity-15">
        <div className="floating-element absolute top-20 left-20 w-32 h-32 bg-white rounded-full pulse-slow"></div>
        <div className="floating-element absolute bottom-20 right-20 w-24 h-24 bg-blue-200 rounded-full" style={{ animationDelay: "-2s" }}></div>
        <div className="floating-element absolute top-1/2 left-1/4 w-16 h-16 bg-white rounded-full" style={{ animationDelay: "-4s" }}></div>
        <div className="floating-element absolute top-1/3 right-1/3 w-20 h-20 bg-blue-100 rounded-full" style={{ animationDelay: "-1s" }}></div>
        <div className="floating-element absolute bottom-1/3 left-1/3 w-12 h-12 bg-white rounded-full" style={{ animationDelay: "-3s" }}></div>
      </div>
      
      <div className="container mx-auto px-6 text-center text-white relative z-10">
        <div className="fade-in-up">
          <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6">
            Hi, I'm <span className="text-blue-200">Alex</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto font-light">
            Frontend Developer & UI/UX Enthusiast
          </p>
          <p className="text-lg mb-10 max-w-3xl mx-auto text-blue-100">
            Passionate about creating beautiful, functional web experiences that make a difference in people's lives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleScrollToAbout}
              className="bg-white text-navy-900 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Learn More
            </button>
            <button 
              onClick={handleScrollToContact}
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-navy-900 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <ChevronDown className="w-8 h-8" />
      </div>
    </section>
  );
}
