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
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-navy-900 mb-4">My Skills</h2>
          <div className="w-24 h-1 bg-navy-500 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Here are the technologies and tools I work with to bring ideas to life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card p-8 rounded-2xl border border-gray-200 bg-white">
              <div className="text-center">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 border-2 ${getColorClasses(skill.color)}`}>
                  <span className="text-2xl">{skill.icon}</span>
                </div>
                <h3 className="text-xl font-poppins font-semibold text-navy-900 mb-2">{skill.name}</h3>
                <p className="text-gray-600 mb-4">{skill.description}</p>
                <div className="mt-4 bg-gray-200 rounded-full h-2">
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
