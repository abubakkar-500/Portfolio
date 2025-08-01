import { ExternalLink, Github, Calendar } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Dashboard",
    description: "A comprehensive admin dashboard for managing online stores with real-time analytics, inventory management, and customer insights.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Chart.js"],
    liveDemo: "#",
    github: "#",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    date: "2024",
    gradient: "gradient-bg-1"
  },
  {
    title: "Task Management App",
    description: "A collaborative project management tool with drag-and-drop functionality, team collaboration features, and deadline tracking.",
    technologies: ["Next.js", "Node.js", "MongoDB", "Socket.io"],
    liveDemo: "#",
    github: "#",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    date: "2024",
    gradient: "gradient-bg-2"
  },
  {
    title: "Weather Forecast App",
    description: "A beautiful weather application with 7-day forecasts, interactive maps, and location-based weather alerts with stunning UI.",
    technologies: ["React", "API Integration", "CSS3", "Geolocation"],
    liveDemo: "#",
    github: "#",
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    date: "2023",
    gradient: "gradient-bg-3"
  },
  {
    title: "Recipe Sharing Platform",
    description: "A social platform for food enthusiasts to share recipes, rate dishes, and connect with fellow cooking enthusiasts worldwide.",
    technologies: ["Vue.js", "Express.js", "PostgreSQL", "AWS S3"],
    liveDemo: "#",
    github: "#",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    date: "2023",
    gradient: "gradient-bg-4"
  },
  {
    title: "Fitness Tracker Mobile App",
    description: "A mobile-responsive fitness tracking application with workout plans, progress monitoring, and social sharing features.",
    technologies: ["React Native", "Firebase", "Redux", "Charts"],
    liveDemo: "#",
    github: "#",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    date: "2023",
    gradient: "gradient-bg-5"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="floating-element absolute top-40 left-40 w-36 h-36 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-2xl"></div>
        <div className="floating-element absolute bottom-40 right-40 w-28 h-28 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full blur-2xl" style={{ animationDelay: "-3s" }}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">My Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Here are some of the projects I've worked on, showcasing my skills in frontend development and problem-solving
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className={`card-hover bg-gray-900/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden border border-gray-700/50 slide-in-${index % 2 === 0 ? 'left' : 'right'}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden group">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className={`absolute inset-0 ${project.gradient} opacity-0 group-hover:opacity-80 transition-opacity duration-300 flex items-center justify-center`}>
                  <div className="flex space-x-4">
                    <a 
                      href={project.liveDemo} 
                      className="glass-effect text-white p-3 rounded-full hover:bg-white/20 transition-colors"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                    <a 
                      href={project.github} 
                      className="glass-effect text-white p-3 rounded-full hover:bg-white/20 transition-colors"
                      title="View Code"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-poppins font-semibold text-white">{project.title}</h3>
                  <div className="flex items-center text-gray-400 text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    {project.date}
                  </div>
                </div>
                
                <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="px-3 py-1 bg-gray-800/50 text-blue-300 rounded-full text-sm font-medium border border-gray-600/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-4">
                  <a 
                    href={project.liveDemo}
                    className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors font-medium"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                  <a 
                    href={project.github}
                    className="flex items-center space-x-2 text-gray-400 hover:text-gray-300 transition-colors font-medium"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}