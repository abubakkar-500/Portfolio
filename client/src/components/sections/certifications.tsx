export default function Certifications() {
  const certifications = [
    {
      title: "MERN Stack Application Specilization",
      issuer: "BOARD INFINITY (Coursera)",
      date: "JUL 2025",
      iconClass: "fab fa-js-square",
      description: "Learned React, JavaScript ES6+, Node.js, and Express for building full-stack web apps."
    },
    {
      title: "Frontend Development using ReactJS ",
      issuer: "IBM (Coursera)",
      date: "Jan 2025",
      iconClass: "fab fa-react",
      description: "Learned React, JavaScript ES6+, HTML, and CSS for building Responsive web apps."

    },
    {
      title: "Developing Front-End Apps with ReactJS",
      issuer: "BOARD INFINITY (Coursera) ",
      date: "Oct 2024",
      iconClass: "fab fa-react",
      description: "Learned React, JavaScript, HTML, and CSS for building Responsive web apps."

    },
    {
      title: "Git & GitHub",
      issuer: "GitHub",
      date: "Sep 2024",
      iconClass: "fab fa-git-alt",
      description: "Learned Git, GitHub, CI/CD web apps."

    },
    {
      title: "Web development with HTML, CSS, JAVASCRIPT",
      issuer: "University Of London (Coursera)",
      date: "Jul 2024",
      iconClass: "fab fa-css3-alt",
      description: "Learned HTML, CSS and Javascript."

    },
    {
      title: "Responsive website Basics",
      issuer: "University Of California (Coursera)",
      date: "Apr 2024",
      iconClass: "fas fa-code",
      description: "Learned HTML, CSS and Javascript."

    },
    {
      title: "Developing Back-End Applications with NodeJS and ExpressJS",
      issuer: "IBM (Coursera)",
      date: "Aug 2023",
      iconClass: "fab fa-html5",
      description: "Learned JavaScript ES6+, Node.js, and Express for building full-stack web apps."

    },
    {
      title: "Database For Data Scientists Specialization",
      issuer: "University Of Colorado Boulder (Coursera) ",
      date: "Jul 2023",
      iconClass: "fas fa-tachometer-alt",
      description: "Learned Database Management System, NO SQL, MongoDB, and Big Data."

    },

  ];

  return (
    <section
      id="certifications"
      className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden"
    >
      <style>
        {`
          .cert-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 1.5rem;
          }

          .cert-card {
            background: rgba(75, 85, 99, 0.1); /* gray overlay */
            border: 1px solid rgba(156, 163, 175, 0.2);
            padding: 1.75rem;
            border-radius: 1rem;
            text-align: center;
            backdrop-filter: blur(4px);
            transition: all 0.3s ease;
          }

          .cert-card:hover {
            background: rgba(75, 85, 99, 0.2);
            transform: translateY(-6px);
            box-shadow: 0 10px 25px rgba(156, 163, 175, 0.1);
          }

          .cert-icon {
            font-size: 2.5rem;
            color: #38bdf8;
            margin-bottom: 1rem;
          }

          .cert-card h3 {
            color: white;
            font-size: 1.15rem;
            font-weight: 600;
            margin-bottom: 0.3rem;
          }

          .cert-card .issuer {
            color: #a5b4fc;
            font-size: 0.95rem;
            margin-bottom: 0.25rem;
          }

          .cert-card .date {
            color: #d1d5db;
            font-size: 0.85rem;
          }

          .cert-title {
            font-size: 2.5rem;
            font-weight: bold;
            background: linear-gradient(to right, #22d3ee, #a78bfa);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 0.5rem;
          }

          .cert-subtitle {
            color: #d1d5db;
            font-size: 1.125rem;
            margin-bottom: 2.5rem;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
            text-align: center;
          }

          .divider {
            width: 100px;
            height: 4px;
            background: linear-gradient(to right, #38bdf8, #818cf8);
            margin: 1rem auto 2rem;
            border-radius: 2px;
          }
        `}
      </style>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="cert-title">Certifications</h2>
          <div className="divider"></div>
          <p className="cert-subtitle">
            Courses and credentials that reflect my learning journey in tech
          </p>
        </div>

        <div className="cert-grid">
          {certifications.map((cert, index) => (
            <div key={index} className="cert-card">
              <div className="cert-icon">
                <i className={cert.iconClass}></i>
              </div>
              <h3>{cert.title}</h3>
              <div className="issuer">{cert.issuer}</div>
              <div className="date">{cert.date}</div>
              <p className="text-gray-400 text-sm mt-2">{cert.description}</p>

            </div>
          ))}
        </div>
        {/* Summary Stats */}
        <div className="mt-16 text-center fade-in-up">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-navy-900 mb-2">15+</div>
              <div className="text-gray-600">Courses Completed</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-navy-900 mb-2">400+</div>
              <div className="text-gray-600">Learning Hours</div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
              <div className="text-3xl font-bold text-navy-900 mb-2">10+</div>
              <div className="text-gray-600">Hands-on Projects</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
