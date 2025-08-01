const skills = [
  {
    name: "HTML5",
    icon: "🏗️",
    description: "Semantic markup and modern HTML standards",
    progress: 90,
    color: "orange"
  },
  {
    name: "CSS3",
    icon: "🎨",
    description: "Modern styling with Flexbox, Grid, and animations",
    progress: 85,
    color: "blue"
  },
  {
    name: "JavaScript",
    icon: "⚡",
    description: "ES6+ features and modern JavaScript development",
    progress: 80,
    color: "yellow"
  },
  {
    name: "React",
    icon: "⚛️",
    description: "Component-based UI development and hooks",
    progress: 75,
    color: "cyan"
  },
  {
    name: "Figma",
    icon: "🎭",
    description: "UI/UX design and prototyping",
    progress: 70,
    color: "purple"
  },
  {
    name: "Git",
    icon: "🔧",
    description: "Version control and collaborative development",
    progress: 85,
    color: "gray"
  }
];

const getColorClasses = (color: string) => {
  const colorMap = {
    orange: "bg-orange-100 text-orange-500 border-orange-200",
    blue: "bg-blue-100 text-blue-500 border-blue-200",
    yellow: "bg-yellow-100 text-yellow-600 border-yellow-200",
    cyan: "bg-cyan-100 text-cyan-500 border-cyan-200",
    purple: "bg-purple-100 text-purple-500 border-purple-200",
    gray: "bg-gray-100 text-gray-700 border-gray-200"
  };
  return colorMap[color as keyof typeof colorMap] || colorMap.gray;
};

const getProgressColor = (color: string) => {
  const progressMap = {
    orange: "bg-orange-500",
    blue: "bg-blue-500",
    yellow: "bg-yellow-500",
    cyan: "bg-cyan-500",
    purple: "bg-purple-500",
    gray: "bg-gray-700"
  };
  return progressMap[color as keyof typeof progressMap] || progressMap.gray;
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="floating-element absolute top-32 right-32 w-40 h-40 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-2xl"></div>
        <div className="floating-element absolute bottom-32 left-32 w-32 h-32 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-2xl" style={{ animationDelay: "-2s" }}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">My Skills</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Here are the technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card p-8 rounded-2xl border border-gray-700/50 bg-gray-900/50 backdrop-blur-sm hover:bg-gray-800/50 transition-all duration-300">
              <div className="text-center">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border-2 ${getColorClasses(skill.color)} bg-gray-800/50`}>
                  <span className="text-2xl">{skill.icon}</span>
                </div>
                <h3 className="text-xl font-poppins font-semibold text-white mb-2">{skill.name}</h3>
                <p className="text-gray-300 mb-4">{skill.description}</p>
                <div className="mt-4 bg-gray-700/50 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-1000 ease-out ${getProgressColor(skill.color)}`}
                    style={{ width: `${skill.progress}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
