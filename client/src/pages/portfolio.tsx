import Header from "@/components/sections/header";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Skills from "@/components/sections/skills";
import Hobbies from "@/components/sections/hobbies";
import Contact from "@/components/sections/contact";
import Footer from "@/components/sections/footer";
import ScrollToTop from "@/components/scroll-to-top";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero />
      <About />
      <Skills />
      <Hobbies />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  );
}
