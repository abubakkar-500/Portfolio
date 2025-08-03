export default function Skills() {
  const skills = [
    {
      name: "HTML & CSS",
      iconClass: "fas fa-code",
      description: "Building modern, semantic, and responsive layouts",
    },
    {
      name: "JavaScript",
      iconClass: "fab fa-js-square",
      description: "Writing clean, interactive, ES6+ code",
    },
    {
      name: "React",
      iconClass: "fab fa-react",
      description: "Developing dynamic UIs with components and hooks",
    },
    {
      name: "Node.js & Express",
      iconClass: "fab fa-node-js",
      description: "Creating server-side APIs and backend services",
    },
    {
      name: "Databases (MongoDB, NoSQL)",
      iconClass: "fas fa-database",
      description: "Managing data with MongoDB and NoSQL systems",
    },
    {
      name: "Git & GitHub",
      iconClass: "fab fa-git-alt",
      description: "Version control and team collaboration",
    },
  ];

  return (
    <section
      id="skills"
      style={{
        padding: "4rem 1rem",
        background: "linear-gradient(to bottom right, #000, #111)",
      }}
    >
      <style>
        {`
          .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 2rem;
          }

          .skill-card {
            background: rgba(13, 148, 136, 0.15);
            border: 1px solid rgba(94, 234, 212, 0.25);
            padding: 2rem;
            border-radius: 1rem;
            text-align: center;
            backdrop-filter: blur(4px);
            transition: all 0.3s ease;
          }

          .skill-card:hover {
            background: rgba(13, 148, 136, 0.25);
            transform: translateY(-6px);
            box-shadow: 0 10px 25px rgba(94, 234, 212, 0.15);
          }

          .skill-icon {
            font-size: 2.5rem;
            color: #5eead4;
            margin-bottom: 1rem;
          }

          .skill-card h3 {
            color: white;
            font-size: 1.25rem;
            margin-bottom: 0.5rem;
          }

          .skill-card p {
            color: #d1d5db;
            font-size: 0.95rem;
          }

          .section-title {
            font-size: 2.5rem;
            font-weight: bold;
            background: linear-gradient(to right, #2dd4bf, #22d3ee);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 0.5rem;
          }

          .section-subtitle {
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
            background: linear-gradient(to right, #14b8a6, #0ea5e9);
            margin: 1rem auto 2rem;
            border-radius: 2px;
          }
        `}
      </style>

      <div className="container mx-auto max-w-6xl px-6">
        <div className="text-center mb-12">
          <h2 className="section-title">My Skills</h2>
          <div className="divider"></div>
          <p className="section-subtitle">
            Here are the technologies and tools I work with to bring ideas to life.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, idx) => (
            <div key={idx} className="skill-card">
              <div className="skill-icon">
                <i className={skill.iconClass}></i>
              </div>
              <h3>{skill.name}</h3>
              <p>{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
