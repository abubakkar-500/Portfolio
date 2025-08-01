import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    title: "Frontend Development Intern",
    company: "TechVision Solutions",
    location: "San Francisco, CA",
    duration: "June 2024 - Present",
    type: "Internship",
    description: [
      "Developing responsive web applications using React.js and TypeScript for client projects",
      "Collaborating with UX/UI designers to implement pixel-perfect designs and enhance user experience",
      "Optimizing website performance and implementing modern CSS frameworks like Tailwind CSS",
      "Participating in code reviews and agile development processes with senior developers"
    ],
    skills: ["React.js", "TypeScript", "Tailwind CSS", "Git", "Figma"],
    gradient: "from-blue-500 to-purple-600",
    icon: "💻"
  },
  {
    title: "Web Development Intern",
    company: "Digital Innovations Inc.",
    location: "Remote",
    duration: "January 2024 - May 2024",
    type: "Internship", 
    description: [
      "Built and maintained company website using HTML5, CSS3, and vanilla JavaScript",
      "Implemented responsive design principles to ensure cross-device compatibility",
      "Integrated third-party APIs for enhanced functionality and data visualization",
      "Assisted in creating documentation and user guides for internal tools"
    ],
    skills: ["HTML5", "CSS3", "JavaScript", "API Integration", "Responsive Design"],
    gradient: "from-green-500 to-teal-600",
    icon: "🌐"
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-white relative overflow-hidden">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="floating-element absolute top-10 left-10 w-20 h-20 bg-navy-500 rounded-full"></div>
        <div className="floating-element absolute bottom-20 right-20 w-16 h-16 bg-navy-400 rounded-full" style={{ animationDelay: "-2s" }}></div>
        <div className="floating-element absolute top-1/2 right-1/4 w-12 h-12 bg-navy-300 rounded-full" style={{ animationDelay: "-4s" }}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-poppins font-bold text-navy-900 mb-4">Experience</h2>
          <div className="w-24 h-1 bg-navy-500 mx-auto mb-6"></div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            My journey in the tech industry through internships and hands-on experience
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-navy-200"></div>
            
            {experiences.map((exp, index) => (
              <div 
                key={index} 
                className={`relative mb-12 ${index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:text-right'} slide-in-${index % 2 === 0 ? 'left' : 'right'}`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline Dot */}
                <div className={`absolute w-6 h-6 bg-navy-500 rounded-full border-4 border-white shadow-lg ${
                  index % 2 === 0 ? 'left-5 md:left-1/2 md:-translate-x-1/2' : 'left-5 md:left-1/2 md:-translate-x-1/2'
                }`}></div>
                
                <div className={`ml-16 md:ml-0 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                  <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 card-hover">
                    {/* Header */}
                    <div className="mb-6">
                      <div className="flex items-start justify-between mb-2">
                        <div className={`${index % 2 === 0 ? 'md:text-left' : 'md:text-right'} flex-1`}>
                          <h3 className="text-xl font-poppins font-bold text-navy-900 mb-1">{exp.title}</h3>
                          <h4 className="text-lg font-semibold text-navy-700 mb-2">{exp.company}</h4>
                        </div>
                        <div className={`text-4xl ml-4 ${index % 2 === 0 ? 'md:order-last' : 'md:order-first md:mr-4 md:ml-0'}`}>
                          {exp.icon}
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {exp.duration}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {exp.location}
                        </div>
                        <div className="flex items-center">
                          <Briefcase className="w-4 h-4 mr-1" />
                          {exp.type}
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <ul className={`space-y-3 mb-6 ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                      {exp.description.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start text-gray-600">
                          <span className="text-navy-500 mr-2 mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Skills */}
                    <div className={`${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                      <h5 className="font-semibold text-navy-900 mb-3">Key Technologies:</h5>
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill, skillIndex) => (
                          <span 
                            key={skillIndex}
                            className="px-3 py-1 bg-navy-100 text-navy-700 rounded-full text-sm font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}