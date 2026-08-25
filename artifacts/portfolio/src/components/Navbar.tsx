import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Link } from "wouter";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    const savedTheme = localStorage.getItem("theme");
    const shouldUseDark = savedTheme ? savedTheme === "dark" : true;
    document.documentElement.classList.toggle("dark", shouldUseDark);
    setIsDark(shouldUseDark);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const nextIsDark = !prev;
      document.documentElement.classList.toggle("dark", nextIsDark);
      localStorage.setItem("theme", nextIsDark ? "dark" : "light");
      return nextIsDark;
    });
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Experience", id: "experience" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border py-4 shadow-[0_8px_30px_rgba(15,23,42,0.08)] dark:shadow-none"
          : "bg-transparent py-6"
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-foreground font-bold tracking-tighter"
          data-testid="link-home"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-foreground text-base font-bold tracking-tight text-background">
            BP
          </span>
          <span className="text-sm sm:text-base font-semibold tracking-wide whitespace-nowrap">
            Bhargav Panchal
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollTo(link.id)}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium tracking-wide"
              data-testid={`nav-${link.id}`}
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={toggleTheme}
            className="text-muted-foreground hover:text-foreground transition-colors duration-300"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            data-testid="nav-theme-toggle"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>

        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="text-muted-foreground hover:text-foreground transition-colors duration-300"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            data-testid="nav-theme-toggle-mobile"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="text-muted-foreground hover:text-foreground transition-colors duration-300"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            data-testid="nav-menu-toggle-mobile"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="container mx-auto px-6 pt-2 pb-4 flex flex-col gap-3 border-t border-border bg-background/90 backdrop-blur-md">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollTo(link.id)}
              className="text-left text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium tracking-wide py-1"
              data-testid={`nav-mobile-${link.id}`}
            >
              {link.name}
            </button>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
