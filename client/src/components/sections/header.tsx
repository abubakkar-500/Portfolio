import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-white/90 backdrop-blur-md"
    }`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-poppins font-bold text-navy-900">
            Alex Johnson
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex space-x-6">
            <button 
              onClick={() => handleNavClick("#home")}
              className="text-gray-700 hover:text-navy-700 transition-colors font-medium"
            >
              Home
            </button>
            <button 
              onClick={() => handleNavClick("#about")}
              className="text-gray-700 hover:text-navy-700 transition-colors font-medium"
            >
              About
            </button>
            <button 
              onClick={() => handleNavClick("#skills")}
              className="text-gray-700 hover:text-navy-700 transition-colors font-medium"
            >
              Skills
            </button>
            <button 
              onClick={() => handleNavClick("#projects")}
              className="text-gray-700 hover:text-navy-700 transition-colors font-medium"
            >
              Projects
            </button>
            <button 
              onClick={() => handleNavClick("#experience")}
              className="text-gray-700 hover:text-navy-700 transition-colors font-medium"
            >
              Experience
            </button>
            <button 
              onClick={() => handleNavClick("#certifications")}
              className="text-gray-700 hover:text-navy-700 transition-colors font-medium"
            >
              Certificates
            </button>
            <button 
              onClick={() => handleNavClick("#contact")}
              className="text-gray-700 hover:text-navy-700 transition-colors font-medium"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-navy-900"
            onClick={toggleMobileMenu}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}>
          <div className="py-4 space-y-4">
            <button 
              onClick={() => handleNavClick("#home")}
              className="block w-full text-left text-gray-700 hover:text-navy-700 transition-colors font-medium py-2"
            >
              Home
            </button>
            <button 
              onClick={() => handleNavClick("#about")}
              className="block w-full text-left text-gray-700 hover:text-navy-700 transition-colors font-medium py-2"
            >
              About
            </button>
            <button 
              onClick={() => handleNavClick("#skills")}
              className="block w-full text-left text-gray-700 hover:text-navy-700 transition-colors font-medium py-2"
            >
              Skills
            </button>
            <button 
              onClick={() => handleNavClick("#projects")}
              className="block w-full text-left text-gray-700 hover:text-navy-700 transition-colors font-medium py-2"
            >
              Projects
            </button>
            <button 
              onClick={() => handleNavClick("#experience")}
              className="block w-full text-left text-gray-700 hover:text-navy-700 transition-colors font-medium py-2"
            >
              Experience
            </button>
            <button 
              onClick={() => handleNavClick("#certifications")}
              className="block w-full text-left text-gray-700 hover:text-navy-700 transition-colors font-medium py-2"
            >
              Certificates
            </button>
            <button 
              onClick={() => handleNavClick("#contact")}
              className="block w-full text-left text-gray-700 hover:text-navy-700 transition-colors font-medium py-2"
            >
              Contact
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
