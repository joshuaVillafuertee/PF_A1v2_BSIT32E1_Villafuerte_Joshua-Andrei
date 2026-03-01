import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaGithub, FaFacebookF, FaTiktok, FaLinkedinIn } from 'react-icons/fa'
import { HiArrowRight, HiCodeBadge, HiRocketLaunch } from 'react-icons/hi2'

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-rose-50">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <img
              src="/profile.jpg"
              alt="Joshua Andrei F. Villafuerte"
              className="w-32 h-32 mx-auto rounded-full border-4 border-white shadow-xl mb-6"
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl lg:text-7xl font-bold text-stone-800 mb-6"
            style={{ fontFamily: "satoshi-black" }}
          >
            Hi, I'm{" "}
            <span className="text-red-600">Joshua Andrei</span>
            <br />
            Villafuerte
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-2xl lg:text-3xl text-stone-600 mb-8"
            style={{ fontFamily: "satoshi-medium" }}
          >
            Front-End Developer • React Enthusiast • Full-Stack Developer
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-lg text-stone-600 mb-12 max-w-2xl mx-auto"
            style={{ fontFamily: "satoshi-regular" }}
          >
            A passionate BSIT student with 3 years of college experience, specializing in modern web development.
            I enjoy building full-stack applications with clean code and creating seamless user experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Link
              to="/projects"
              className="inline-flex items-center px-8 py-3 bg-stone-800 text-white rounded-lg hover:bg-stone-700 transition-colors duration-300"
              style={{ fontFamily: "satoshi-medium" }}
            >
              <HiRocketLaunch className="mr-2" size={20} />
              View Projects
              <HiArrowRight className="ml-2" size={20} />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center px-8 py-3 border-2 border-stone-800 text-stone-800 rounded-lg hover:bg-stone-800 hover:text-white transition-colors duration-300"
              style={{ fontFamily: "satoshi-medium" }}
            >
              <HiCodeBadge className="mr-2" size={20} />
              About Me
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex justify-center space-x-6"
          >
            <a
              href="https://github.com/joshuaVillafuertee"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-600 hover:text-stone-800 transition-colors duration-300"
            >
              <FaGithub size={24} />
            </a>
            <a
              href="https://www.facebook.com/joshua.villafuerte.319445/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-600 hover:text-stone-800 transition-colors duration-300"
            >
              <FaFacebookF size={24} />
            </a>
            <a
              href="https://x.com/Joshuaandr85951"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-600 hover:text-stone-800 transition-colors duration-300"
            >
              <FaTiktok size={24} />
            </a>
            <a
              href="#"
              className="text-stone-600 hover:text-stone-800 transition-colors duration-300"
            >
              <FaLinkedinIn size={24} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="py-20 px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <HiCodeBadge className="text-red-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-2" style={{ fontFamily: "satoshi-bold" }}>
                3 Years Experience
              </h3>
              <p className="text-stone-600" style={{ fontFamily: "satoshi-regular" }}>
                BSIT student with strong foundation in computer science and web development
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <HiRocketLaunch className="text-red-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-2" style={{ fontFamily: "satoshi-bold" }}>
                31+ Projects
              </h3>
              <p className="text-stone-600" style={{ fontFamily: "satoshi-regular" }}>
                Active GitHub contributor with numerous academic and personal projects
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaGithub className="text-red-600" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-stone-800 mb-2" style={{ fontFamily: "satoshi-bold" }}>
                Full-Stack Developer
              </h3>
              <p className="text-stone-600" style={{ fontFamily: "satoshi-regular" }}>
                Proficient in React, Node.js, REST APIs, and modern web technologies
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage
