// Seed data extracted from Abu Bakar's CV
export const seedData = {
  portfolioInfo: {
    firstName: "Abu",
    lastName: "Bakar",
    title: "MERN Stack Developer",
    bio: "Motivated and detail-oriented Computer Systems Engineer with over 2 years of hands-on experience in developing dynamic and responsive web applications using the MERN stack. Proficient in RESTful API development, UI component design, and frontend-backend integration.",
    email: "your-email@example.com", // UPDATE THIS
    phone: "+92-3XX-XXXXXXX", // UPDATE THIS
    location: "Swabi, KPK",
    profileImage: "/src/public/profile5.jpg"
  },
  
  skills: [
    {
      name: "React.js",
      description: "Building dynamic and responsive UIs with modern React patterns, hooks, and component design",
      category: "Frontend",
      proficiency: 5,
      order: 1
    },
    {
      name: "Node.js & Express",
      description: "Creating scalable backend APIs and server-side applications with Express.js",
      category: "Backend",
      proficiency: 5,
      order: 2
    },
    {
      name: "MongoDB",
      description: "NoSQL database design, optimization, and data management",
      category: "Database",
      proficiency: 4,
      order: 3
    },
    {
      name: "JavaScript (ES6+)",
      description: "Writing clean, modern JavaScript code with ES6+ features",
      category: "Frontend",
      proficiency: 5,
      order: 4
    },
    {
      name: "HTML5 & CSS3",
      description: "Semantic HTML markup and responsive CSS styling with modern techniques",
      category: "Frontend",
      proficiency: 5,
      order: 5
    },
    {
      name: "Tailwind CSS",
      description: "Utility-first CSS framework for rapid UI development",
      category: "Frontend",
      proficiency: 4,
      order: 6
    },
    {
      name: "Git & GitHub",
      description: "Version control, collaboration, and code management",
      category: "Tools",
      proficiency: 4,
      order: 7
    },
    {
      name: "Docker",
      description: "Containerization and deployment of applications",
      category: "DevOps",
      proficiency: 3,
      order: 8
    }
  ],

  experience: [
    {
      jobTitle: "Frontend Development Intern",
      company: "Internship Pakistan",
      location: "Remote",
      duration: "Aug 2025 - Present",
      description: [
        "Developing responsive web applications using React.js and JavaScript",
        "Collaborating with designers to implement modern UI/UX best practices",
        "Using Tailwind CSS for styling and maintaining consistency",
        "Participating in code reviews and Agile development cycles"
      ],
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Git", "Figma"],
      type: "Internship",
      order: 1
    },
    {
      jobTitle: "Web Development Intern",
      company: "Assetizers",
      location: "Peshawar, KPK",
      duration: "Jul 2024 - Sep 2024",
      description: [
        "Built and maintained company websites using HTML, CSS, and JavaScript",
        "Ensured responsive and accessible design implementations",
        "Integrated external APIs for additional functionality",
        "Assisted in creating documentation for internal tools"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "API Integration", "Responsive Design"],
      type: "Internship",
      order: 2
    }
  ],

  education: [
    {
      degree: "BS Computer Systems Engineering",
      institution: "University Name",
      field: "Computer Systems Engineering",
      graduationDate: "2024",
      description: "Graduated with hands-on experience in software development and web technologies"
    }
  ],

  projects: [
    {
      title: "Book Review Hub",
      description: "A comprehensive MERN application that allows users to register, log in, browse books, and leave detailed reviews with a seamless and secure architecture.",
      technologies: ["React", "JavaScript", "Express.js", "MongoDB"],
      liveDemo: "#",
      github: "https://github.com/abubakkar-500/read-reviews-hub.git",
      videoUrl: "/src/public/MERN_STACK_03.mp4",
      imageUrl: "/api/placeholder/400/300", // Will be replaced with actual image
      date: "2025",
      featured: true,
      order: 1
    },
    {
      title: "Machine Learning Web Application",
      description: "Advanced ML web app focusing on shadow detection and removal from images using GANs with a clean multi-page structure featuring methodology, gallery, and team sections.",
      technologies: ["React.js", "Vite", "JavaScript", "HTML5/CSS3"],
      liveDemo: "#",
      github: "#",
      videoUrl: "/src/public/GANs_02.mp4",
      imageUrl: "/api/placeholder/400/300",
      date: "2025",
      featured: true,
      order: 2
    },
    {
      title: "Paradise Nursery Shopping App",
      description: "Responsive e-commerce web application for browsing and purchasing house plants with product listing and shopping cart functionality.",
      technologies: ["React", "Javascript", "HTML5/CSS3", "Vite"],
      liveDemo: "#",
      github: "#",
      videoUrl: "/src/public/nursay2.mp4",
      imageUrl: "/api/placeholder/400/300",
      date: "2024",
      featured: true,
      order: 3
    },
    {
      title: "Food Recipe Platform",
      description: "Social platform for food enthusiasts to share recipes, rate dishes, and connect with fellow cooking enthusiasts worldwide.",
      technologies: ["React", "Vite", "Javascript", "HTML/CSS"],
      liveDemo: "#",
      github: "#",
      videoUrl: "/src/public/food02.mp4",
      imageUrl: "/api/placeholder/400/300",
      date: "2024",
      featured: false,
      order: 4
    },
    {
      title: "Instagram Clone",
      description: "Full-featured Instagram clone with authentication, post uploads, image filters, and interactive feed functionality.",
      technologies: ["React", "Javascript", "HTML", "CSS"],
      liveDemo: "#",
      github: "#",
      videoUrl: "/src/public/instagram_clone.mp4",
      imageUrl: "/api/placeholder/400/300",
      date: "2023",
      featured: false,
      order: 5
    }
  ],

  certifications: [
    {
      title: "MERN Stack Application Specialization",
      issuer: "BOARD INFINITY (Coursera)",
      date: "JUL 2025",
      description: "Learned React, JavaScript ES6+, Node.js, and Express for building full-stack web applications",
      url: "#",
      order: 1
    },
    {
      title: "Frontend Development using ReactJS",
      issuer: "IBM (Coursera)",
      date: "Jan 2025",
      description: "Learned React, JavaScript ES6+, HTML, and CSS for building responsive web applications",
      url: "#",
      order: 2
    },
    {
      title: "Developing Front-End Apps with ReactJS",
      issuer: "BOARD INFINITY (Coursera)",
      date: "Oct 2024",
      description: "Learned React, JavaScript, HTML, and CSS for building responsive web applications",
      url: "#",
      order: 3
    },
    {
      title: "Git & GitHub",
      issuer: "GitHub",
      date: "Sep 2024",
      description: "Learned Git, GitHub, CI/CD workflows for web applications",
      url: "#",
      order: 4
    },
    {
      title: "Web development with HTML, CSS, JAVASCRIPT",
      issuer: "University Of London (Coursera)",
      date: "Jul 2024",
      description: "Comprehensive course on HTML, CSS, and JavaScript fundamentals",
      url: "#",
      order: 5
    },
    {
      title: "Responsive website Basics",
      issuer: "University Of California (Coursera)",
      date: "Apr 2024",
      description: "Learned responsive design principles with HTML, CSS, and JavaScript",
      url: "#",
      order: 6
    },
    {
      title: "Developing Back-End Applications with NodeJS and ExpressJS",
      issuer: "IBM (Coursera)",
      date: "Aug 2023",
      description: "Learned JavaScript ES6+, Node.js, and Express for building full-stack applications",
      url: "#",
      order: 7
    },
    {
      title: "Database For Data Scientists Specialization",
      issuer: "University Of Colorado Boulder (Coursera)",
      date: "Jul 2023",
      description: "Learned Database Management System, NoSQL, MongoDB, and Big Data concepts",
      url: "#",
      order: 8
    }
  ]
};
