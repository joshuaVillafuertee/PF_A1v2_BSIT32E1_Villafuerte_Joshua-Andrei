import React, { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { Menu, X } from "lucide-react"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "./ui/sheet"
import { Button } from "./ui/button"
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md"
import { FaFacebookF, FaGithub, FaLinkedinIn, FaInstagram, FaTiktok } from "react-icons/fa"

const navMenu = [
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false); // mobile menu
  const [sheetOpen, setSheetOpen] = useState(false); // contact sheet
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const currentPath = location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b-2 border-stone-800 ${
        scrolled
          ? "bg-gradient-to-r from-rose-200 to-red-200 shadow-lg"
          : "bg-red-200"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-4 px-6 lg:px-8">
        
        {/* Logo */}
        <div className="flex-shrink-0">
          <Link
            to="/"
            className="text-2xl text-stone-800 hover:text-white transition-colors duration-300"
            style={{ fontFamily: "satoshi-black" }}
          >
            &lt;Villafuerte/&gt;
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navMenu.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`text-lg font-medium transition-colors duration-300 ${
                currentPath === item.href
                  ? "text-stone-900 border-b-2 border-stone-900"
                  : "text-stone-700 hover:text-stone-900"
              }`}
              style={{ fontFamily: "satoshi-medium" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Contact Button (Desktop) */}
        <div className="hidden md:block">
          <Button
            onClick={() => setSheetOpen(true)}
            className="bg-stone-800 text-white hover:bg-stone-700 transition-colors duration-300"
            style={{ fontFamily: "satoshi-medium" }}
          >
            Contact Me
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-stone-800 hover:text-stone-600 transition-colors duration-300"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-red-100 border-t border-stone-300">
          <div className="container mx-auto px-6 py-4">
            <nav className="flex flex-col space-y-4">
              {navMenu.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-medium transition-colors duration-300 ${
                    currentPath === item.href
                      ? "text-stone-900 border-b-2 border-stone-900"
                      : "text-stone-700 hover:text-stone-900"
                  }`}
                  style={{ fontFamily: "satoshi-medium" }}
                >
                  {item.label}
                </Link>
              ))}
              <Button
                onClick={() => {
                  setSheetOpen(true);
                  setIsOpen(false);
                }}
                className="bg-stone-800 text-white hover:bg-stone-700 transition-colors duration-300 w-full"
                style={{ fontFamily: "satoshi-medium" }}
              >
                Contact Me
              </Button>
            </nav>
          </div>
        </div>
      )}

      {/* Contact Sheet */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="bg-stone-50 border-stone-200">
          <SheetHeader>
            <SheetTitle className="text-stone-800" style={{ fontFamily: "satoshi-bold" }}>
              Get in Touch
            </SheetTitle>
          </SheetHeader>
          <div className="mt-6 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <MdEmail className="text-stone-600" size={20} />
                <span className="text-stone-700" style={{ fontFamily: "satoshi-regular" }}>
                  joshuaandreivillafuerte3@gmail.com
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <MdPhone className="text-stone-600" size={20} />
                <span className="text-stone-700" style={{ fontFamily: "satoshi-regular" }}>
                  +63 XXX XXX XXXX
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <MdLocationOn className="text-stone-600" size={20} />
                <span className="text-stone-700" style={{ fontFamily: "satoshi-regular" }}>
                  Philippines
                </span>
              </div>
            </div>
            
            <div className="pt-4 border-t border-stone-200">
              <p className="text-sm text-stone-600 mb-4" style={{ fontFamily: "satoshi-regular" }}>
                Connect with me on social media
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://github.com/joshuaVillafuertee"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-600 hover:text-stone-800 transition-colors duration-300"
                >
                  <FaGithub size={20} />
                </a>
                <a
                  href="https://www.facebook.com/joshua.villafuerte.319445/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-600 hover:text-stone-800 transition-colors duration-300"
                >
                  <FaFacebookF size={20} />
                </a>
                <a
                  href="https://x.com/Joshuaandr85951"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-600 hover:text-stone-800 transition-colors duration-300"
                >
                  <FaTiktok size={20} />
                </a>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
};

export default Header;
