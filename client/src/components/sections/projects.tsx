import { ExternalLink, Github, Calendar } from "lucide-react";

const projects = [
  {
    title: "Book_Review_Hub",
    description:
      "This app allows users to register, log in, browse books, and leave reviews—powered by a seamless and secure MERN architecture.",
    technologies: ["React", "JavaScript", "Express/Node", "MongoDB"],
    liveDemo: "#",
    github: "https://github.com/abubakkar-500/read-reviews-hub.git",
    video: "/src/public/MERN_STACK_03.mp4", // 👈 local video in public/videos/
    date: "2025",
    gradient: "gradient-bg-1",
  },
  {
    title: "Machine_Learning_web_application",
    description:
      " The app focuses on shadow detection and removal from images using GANs (Generative Adversarial Networks), featuring a clean multi-page structure with sections for methodology, gallery, team, and references.",
    technologies: ["React.js", "Vite", "Javacript", "HTML5/CSS3"],
    liveDemo: "#",
    github: "#",
    video: "/src/public/GANs_02.mp4",
    date: "2025",
    gradient: "gradient-bg-2",
  },
  {
    title: "Paradise_Nursery_Shopping_App",
    description:
      "Built a responsive web application for browsing and purchasing house plants. It includes a landing page, product listing page, and shopping cart with add/remove item functionality.",
    technologies: ["React", "Javascript", "HTML5/CSS3", "Vite"],
    liveDemo: "#",
    github: "#",
    video: "/src/public/nursay2.mp4",
    date: "2024",
    gradient: "gradient-bg-3",
  },
  {
    title: "Food_Recipe_Platform",
    description:
      "A social platform for food enthusiasts to share recipes, rate dishes, and connect with fellow cooking enthusiasts worldwide.",
    technologies: ["React", "Vite", "Javascript", "HTML/CSS"],
    liveDemo: "#",
    github: "#",
    video: "/src/public/food02.mp4",
    date: "2024",
    gradient: "gradient-bg-4",
  },
  {
    title: "Instagram_Clone",
    description:
      "Created a full-featured Instagram clone with authentication, post uploads, and interactive feed.",
    technologies: ["React", "Javascript", "HTML", "CSS"],
    liveDemo: "#",
    github: "#",
    video: "/src/public/instagram_clone.mp4",
    date: "2023",
    gradient: "gradient-bg-5",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="floating-element absolute top-40 left-40 w-36 h-36 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-2xl"></div>
        <div
          className="floating-element absolute bottom-40 right-40 w-28 h-28 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full blur-2xl"
          style={{ animationDelay: "-3s" }}
        ></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            My Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Here are some of the projects I've worked on, showcasing my skills
            in frontend development and problem-solving
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`card-hover bg-gray-900/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden border border-gray-700/50 slide-in-${index % 2 === 0 ? "left" : "right"
                }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden group">
                {project.video ? (
                  <video
                    src={project.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <img
                    src={project.video}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                )}

                <div
                  className={`absolute inset-0 ${project.gradient} opacity-0 group-hover:opacity-80 transition-opacity duration-300 flex items-center justify-center`}
                >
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
                  <h3 className="text-xl font-poppins font-semibold text-white">
                    {project.title}
                  </h3>
                  <div className="flex items-center text-gray-400 text-sm">
                    <Calendar className="w-4 h-4 mr-1" />
                    {project.date}
                  </div>
                </div>

                <p className="text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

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
