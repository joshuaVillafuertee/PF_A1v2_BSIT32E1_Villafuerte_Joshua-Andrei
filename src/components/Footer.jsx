import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaFacebookF, FaTiktok, FaLinkedinIn, FaEnvelope } from 'react-icons/fa'
import { MdPhone, MdLocationOn } from 'react-icons/md'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FaGithub, href: "https://github.com/joshuaVillafuertee", label: "GitHub" },
    { icon: FaFacebookF, href: "https://www.facebook.com/joshua.villafuerte.319445/", label: "Facebook" },
    { icon: FaTiktok, href: "https://x.com/Joshuaandr85951", label: "Twitter/X" },
    { icon: FaLinkedinIn, href: "#", label: "LinkedIn" }
  ]

  return (
    <footer className="bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: "satoshi-black" }}>
              &lt;Villafuerte/&gt;
            </h3>
            <p className="text-stone-400 mb-6" style={{ fontFamily: "satoshi-regular" }}>
              A passionate BSIT student specializing in modern web development. 
              Creating elegant solutions with clean code and innovative design.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-stone-400 hover:text-white transition-colors duration-300"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4" style={{ fontFamily: "satoshi-bold" }}>
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="/" className="text-stone-400 hover:text-white transition-colors duration-300" style={{ fontFamily: "satoshi-regular" }}>
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="text-stone-400 hover:text-white transition-colors duration-300" style={{ fontFamily: "satoshi-regular" }}>
                  About
                </a>
              </li>
              <li>
                <a href="/skills" className="text-stone-400 hover:text-white transition-colors duration-300" style={{ fontFamily: "satoshi-regular" }}>
                  Skills
                </a>
              </li>
              <li>
                <a href="/projects" className="text-stone-400 hover:text-white transition-colors duration-300" style={{ fontFamily: "satoshi-regular" }}>
                  Projects
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4" style={{ fontFamily: "satoshi-bold" }}>
              Core Skills
            </h4>
            <ul className="space-y-3">
              <li className="text-stone-400" style={{ fontFamily: "satoshi-regular" }}>
                React.js Development
              </li>
              <li className="text-stone-400" style={{ fontFamily: "satoshi-regular" }}>
                Node.js & REST APIs
              </li>
              <li className="text-stone-400" style={{ fontFamily: "satoshi-regular" }}>
                JWT Authentication
              </li>
              <li className="text-stone-400" style={{ fontFamily: "satoshi-regular" }}>
                Git & GitHub
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-semibold mb-4" style={{ fontFamily: "satoshi-bold" }}>
              Get In Touch
            </h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <FaEnvelope className="text-red-500 mr-3" size={18} />
                <span className="text-stone-400" style={{ fontFamily: "satoshi-regular" }}>
                  joshuaandreivillafuerte3@gmail.com
                </span>
              </div>
              <div className="flex items-center">
                <MdPhone className="text-red-500 mr-3" size={18} />
                <span className="text-stone-400" style={{ fontFamily: "satoshi-regular" }}>
                  +63 XXX XXX XXXX
                </span>
              </div>
              <div className="flex items-center">
                <MdLocationOn className="text-red-500 mr-3" size={18} />
                <span className="text-stone-400" style={{ fontFamily: "satoshi-regular" }}>
                  Philippines
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-stone-800 mt-12 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-stone-400 text-center md:text-left mb-4 md:mb-0" style={{ fontFamily: "satoshi-regular" }}>
              © {currentYear} Joshua Andrei F. Villafuerte. All rights reserved.
            </p>
            <p className="text-stone-400 text-center md:text-right" style={{ fontFamily: "satoshi-regular" }}>
              Built with React, Vite & Tailwind CSS
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
