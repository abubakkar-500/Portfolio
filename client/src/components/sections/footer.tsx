export default function Footer() {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-navy-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h3 className="text-2xl font-poppins font-bold mb-4">Alex Johnson</h3>
          <p className="text-blue-200 mb-6">Frontend Developer & UI/UX Enthusiast</p>
          
          <div className="flex justify-center space-x-6 mb-8">
            <button 
              onClick={() => handleNavClick("#home")}
              className="hover:text-blue-300 transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => handleNavClick("#about")}
              className="hover:text-blue-300 transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => handleNavClick("#skills")}
              className="hover:text-blue-300 transition-colors"
            >
              Skills
            </button>
            <button 
              onClick={() => handleNavClick("#hobbies")}
              className="hover:text-blue-300 transition-colors"
            >
              Hobbies
            </button>
            <button 
              onClick={() => handleNavClick("#contact")}
              className="hover:text-blue-300 transition-colors"
            >
              Contact
            </button>
          </div>

          <div className="border-t border-navy-700 pt-6">
            <p className="text-blue-200">
              © 2024 Alex Johnson. Made with ❤️ and lots of ☕
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
