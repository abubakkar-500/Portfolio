import { MapPin, GraduationCap, Coffee } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="floating-element absolute top-20 left-20 w-24 h-24 bg-blue-500 rounded-full blur-xl"></div>
        <div className="floating-element absolute bottom-20 right-20 w-32 h-32 bg-purple-500 rounded-full blur-xl" style={{ animationDelay: "-3s" }}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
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
            <h3 className="text-2xl font-poppins font-semibold text-white mb-4">
              Hello! I'm a passionate web developer
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm a frontend development intern with a keen eye for design and a passion for creating seamless user experiences. My journey in web development started with curiosity and has evolved into a deep appreciation for clean code and beautiful interfaces.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              I believe in the power of technology to solve real-world problems and I'm constantly learning new tools and techniques to improve my craft. When I'm not coding, you'll find me exploring design trends, contributing to open-source projects, or planning my next creative venture.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-6">
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300">San Francisco, CA</span>
              </div>
              <div className="flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-purple-400" />
                <span className="text-gray-300">Computer Science Student</span>
              </div>
              <div className="flex items-center space-x-2">
                <Coffee className="w-5 h-5 text-pink-400" />
                <span className="text-gray-300">Coffee Enthusiast</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
