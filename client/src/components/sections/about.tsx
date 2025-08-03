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
              src="/src/public/profile5.jpg"
              alt="Profile picture"
              className="w-80 h-80 rounded-2xl mx-auto md:mx-0 object-cover shadow-2xl card-hover"
            />
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-poppins font-semibold text-white mb-4">
              Hello! I'm a passionate MERN stack developer
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              Motivated and detail-oriented Computer Systems Engineer with over 2 years of hands-on experience in developing dynamic and responsive web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js). Proficient in RESTful API development, UI component design, and frontend-backend integration. Experienced with Docker, Git, and modern development tools. A quick learner with strong problem-solving abilities, seeking opportunities to contribute to innovative software development teams.            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              I believe in the power of technology to solve real-world problems and I'm constantly learning new tools and techniques to improve my craft. When I'm not coding, you'll find me exploring design trends, contributing to open-source projects, or planning my next creative venture.
            </p>

            <div className="flex flex-wrap gap-4 pt-6">
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300">Swabi, kpk</span>
              </div>
              <div className="flex items-center space-x-2">
                <GraduationCap className="w-5 h-5 text-purple-400" />
                <span className="text-gray-300">Computer Systems Engineer</span>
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
