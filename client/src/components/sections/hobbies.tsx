const hobbies = [
  {
    name: "Gym",
    icon: "💪",
    description: "I enjoy pushing limits through disciplined gym routines.",
    gradient: "from-blue-50 to-indigo-50",
    iconBg: "bg-blue-500"
  },
  {
    name: "Hiking",
    icon: "🥾",
    description: "Finding peace and inspiration in nature's beauty",
    gradient: "from-green-50 to-emerald-50",
    iconBg: "bg-green-500"
  },
  {
    name: "Reading",
    icon: "📚",
    description: "Diving into tech blogs, sci-fi novels, and design books",
    gradient: "from-purple-50 to-violet-50",
    iconBg: "bg-purple-500"
  },
  {
    name: "Music",
    icon: "🎵",
    description: "Playing guitar and discovering new artists across genres",
    gradient: "from-orange-50 to-red-50",
    iconBg: "bg-orange-500"
  }
];
export default function Hobbies() {
  return (
    <section id="hobbies" className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-4">My Hobbies</h2>
          <div className="w-24 h-1 bg-teal-400 mx-auto mb-6"></div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            When I'm not coding, these are the things that inspire and energize me
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {hobbies.map((hobby, index) => (
            <div
              key={index}
              className="text-center card-hover p-6 rounded-xl bg-gray-800/60 border border-gray-700 backdrop-blur-sm shadow-md hover:bg-gray-700/60 transition-all duration-300"
            >
              <div
                className={`w-20 h-20 ${hobby.iconBg} rounded-full flex items-center justify-center mx-auto mb-4 text-white shadow-lg`}
              >
                <span className="text-3xl">{hobby.icon}</span>
              </div>
              <h3 className="text-xl font-poppins font-semibold text-white mb-2">{hobby.name}</h3>
              <p className="text-gray-400">{hobby.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

