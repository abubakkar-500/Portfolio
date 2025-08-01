import { Award, Calendar, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "React Developer Certification",
    issuer: "Meta (Facebook)",
    date: "December 2023",
    credentialId: "FB-RD-2023-001",
    description: "Advanced React development including hooks, context, and performance optimization",
    logo: "⚛️",
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    date: "November 2023",
    credentialId: "FCC-JS-2023-002",
    description: "Comprehensive course covering ES6+, algorithms, and data structure implementations",
    logo: "🟨",
    color: "from-yellow-500 to-orange-500"
  },
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "October 2023",
    credentialId: "FCC-RWD-2023-003",
    description: "HTML5, CSS3, Flexbox, Grid, and responsive design principles",
    logo: "🎨",
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Git and GitHub Fundamentals",
    issuer: "GitHub",
    date: "September 2023",
    credentialId: "GH-FUND-2023-004",
    description: "Version control, collaboration workflows, and open source contribution",
    logo: "🔧",
    color: "from-gray-700 to-gray-500"
  },
  {
    title: "CSS Grid and Flexbox Mastery",
    issuer: "CSS Grid Academy",
    date: "August 2023",
    credentialId: "CGA-GRID-2023-005",
    description: "Advanced CSS layout techniques and modern design patterns",
    logo: "📐",
    color: "from-green-500 to-teal-500"
  },
  {
    title: "TypeScript for Beginners",
    issuer: "TypeScript Academy",
    date: "July 2023",
    credentialId: "TSA-BEG-2023-006",
    description: "Static typing, interfaces, generics, and TypeScript best practices",
    logo: "🔷",
    color: "from-blue-600 to-indigo-600"
  },
  {
    title: "Web Accessibility (WCAG 2.1)",
    issuer: "WebAIM",
    date: "June 2023",
    credentialId: "WA-WCAG-2023-007",
    description: "Creating inclusive web experiences and accessibility compliance",
    logo: "♿",
    color: "from-emerald-500 to-green-600"
  },
  {
    title: "Frontend Performance Optimization",
    issuer: "Performance Academy",
    date: "May 2023",
    credentialId: "PA-PERF-2023-008",
    description: "Web performance metrics, optimization techniques, and tools",
    logo: "⚡",
    color: "from-orange-500 to-red-500"
  },
  {
    title: "UI/UX Design Fundamentals",
    issuer: "Design Institute",
    date: "April 2023",
    credentialId: "DI-UX-2023-009",
    description: "User experience principles, design thinking, and prototyping",
    logo: "🎭",
    color: "from-pink-500 to-rose-500"
  },
  {
    title: "Google Analytics Certified",
    issuer: "Google",
    date: "March 2023",
    credentialId: "GA-CERT-2023-010",
    description: "Web analytics, user behavior analysis, and data-driven insights",
    logo: "📊",
    color: "from-red-500 to-pink-500"
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="floating-element absolute top-20 right-20 w-32 h-32 bg-navy-500 rounded-full"></div>
        <div className="floating-element absolute bottom-40 left-20 w-24 h-24 bg-blue-500 rounded-full" style={{ animationDelay: "-3s" }}></div>
        <div className="floating-element absolute top-1/3 left-1/3 w-16 h-16 bg-purple-500 rounded-full" style={{ animationDelay: "-1s" }}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-navy-900 mb-4">Certifications</h2>
          <div className="w-24 h-1 bg-navy-500 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Professional certifications and courses that showcase my commitment to continuous learning
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {certifications.map((cert, index) => (
            <div 
              key={index} 
              className="bounce-in bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Certificate Header */}
              <div className={`bg-gradient-to-r ${cert.color} p-6 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full -ml-8 -mb-8"></div>
                
                <div className="relative z-10">
                  <div className="text-3xl mb-3">{cert.logo}</div>
                  <div className="flex items-center mb-2">
                    <Award className="w-5 h-5 mr-2" />
                    <span className="text-sm font-medium">CERTIFIED</span>
                  </div>
                </div>
              </div>

              {/* Certificate Content */}
              <div className="p-6">
                <h3 className="text-lg font-poppins font-bold text-navy-900 mb-2 leading-tight">
                  {cert.title}
                </h3>
                
                <div className="text-navy-700 font-semibold mb-3">
                  {cert.issuer}
                </div>
                
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {cert.description}
                </p>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-2" />
                    {cert.date}
                  </div>
                  <div className="text-xs text-gray-400 font-mono">
                    ID: {cert.credentialId}
                  </div>
                </div>
                
                <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 text-sm font-medium">
                  <ExternalLink className="w-4 h-4" />
                  <span>View Certificate</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-16 text-center fade-in-up">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-navy-900 mb-2">10+</div>
              <div className="text-gray-600">Certifications Earned</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-navy-900 mb-2">500+</div>
              <div className="text-gray-600">Hours of Learning</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-navy-900 mb-2">2024</div>
              <div className="text-gray-600">Year Started</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}