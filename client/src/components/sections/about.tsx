import { MapPin, GraduationCap, Coffee } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-navy-900 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-navy-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="text-center md:text-left">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=500" 
              alt="Profile picture" 
              className="w-80 h-80 rounded-2xl mx-auto md:mx-0 object-cover shadow-2xl card-hover"
            />
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-poppins font-semibold text-navy-900 mb-4">
              Hello! I'm a passionate web developer
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              I'm a frontend development intern with a keen eye for design and a passion for creating seamless user experiences. My journey in web development started with curiosity and has evolved into a deep appreciation for clean code and beautiful interfaces.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              I believe in the power of technology to solve real-world problems and I'm constantly learning new tools and techniques to improve my craft. When I'm not coding, you'll find me exploring design trends, contributing to open-source projects, or planning my next creative venture.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-6">
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-navy-500" />
                <span className="text-gray-600">San Francisco, CA</span>
              </div>
              <div className="flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-navy-500" />
                <span className="text-gray-600">Computer Science Student</span>
              </div>
              <div className="flex items-center space-x-2">
                <Coffee className="w-5 h-5 text-navy-500" />
                <span className="text-gray-600">Coffee Enthusiast</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
