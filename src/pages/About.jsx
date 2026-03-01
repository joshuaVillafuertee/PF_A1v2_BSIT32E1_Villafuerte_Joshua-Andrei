import React from 'react'
import { motion } from 'framer-motion'
import { FaGraduationCap, FaCode, FaServer, FaGitAlt } from 'react-icons/fa'
import { HiCheckCircle } from 'react-icons/hi'

const About = () => {
  const skills = [
    { icon: FaCode, title: "Front-End Development", description: "React.js, JavaScript, HTML & CSS" },
    { icon: FaServer, title: "Back-End Development", description: "Node.js, REST APIs, JWT Authentication" },
    { icon: FaGitAlt, title: "Version Control", description: "Git & GitHub, collaborative workflows" },
    { icon: FaGraduationCap, title: "Education", description: "3 years BSIT, Computer Science fundamentals" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-rose-50 py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl lg:text-6xl font-bold text-stone-800 mb-6" style={{ fontFamily: "satoshi-black" }}>
            About <span className="text-red-600">Me</span>
          </h1>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto" style={{ fontFamily: "satoshi-regular" }}>
            Get to know more about my journey, skills, and passion for web development
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img
              src="https://picsum.photos/800/600"
              alt="About me"
              className="rounded-2xl shadow-2xl w-full"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-stone-800 mb-6" style={{ fontFamily: "satoshi-bold" }}>
              My Story
            </h2>
            <p className="text-lg text-stone-600 leading-relaxed" style={{ fontFamily: "satoshi-regular" }}>
              I'm a passionate BSIT student with 3 years of college experience, specializing in modern web development. 
              I enjoy building full-stack applications with clean code and creating seamless user experiences.
            </p>
            <p className="text-lg text-stone-600 leading-relaxed" style={{ fontFamily: "satoshi-regular" }}>
              My journey in web development started with curiosity and evolved into a passion for creating 
              innovative solutions. I specialize in React.js frontend development and Node.js backend systems, 
              with a strong foundation in REST APIs and authentication mechanisms.
            </p>
            
            <div className="space-y-4 pt-6">
              <h3 className="text-xl font-semibold text-stone-800" style={{ fontFamily: "satoshi-bold" }}>
                Key Highlights
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <HiCheckCircle className="text-red-600 mt-1 mr-3 flex-shrink-0" size={20} />
                  <span className="text-stone-600" style={{ fontFamily: "satoshi-regular" }}>
                    3 years of Computer Science education with focus on web technologies
                  </span>
                </li>
                <li className="flex items-start">
                  <HiCheckCircle className="text-red-600 mt-1 mr-3 flex-shrink-0" size={20} />
                  <span className="text-stone-600" style={{ fontFamily: "satoshi-regular" }}>
                    Strong expertise in REST APIs and JWT Authentication systems
                  </span>
                </li>
                <li className="flex items-start">
                  <HiCheckCircle className="text-red-600 mt-1 mr-3 flex-shrink-0" size={20} />
                  <span className="text-stone-600" style={{ fontFamily: "satoshi-regular" }}>
                    Proficient in Node.js backend development and database management
                  </span>
                </li>
                <li className="flex items-start">
                  <HiCheckCircle className="text-red-600 mt-1 mr-3 flex-shrink-0" size={20} />
                  <span className="text-stone-600" style={{ fontFamily: "satoshi-regular" }}>
                    Expert in Git & GitHub version control with 31+ active repositories
                  </span>
                </li>
                <li className="flex items-start">
                  <HiCheckCircle className="text-red-600 mt-1 mr-3 flex-shrink-0" size={20} />
                  <span className="text-stone-600" style={{ fontFamily: "satoshi-regular" }}>
                    React.js frontend specialist with modern component-based architecture
                  </span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-stone-800 text-center mb-12" style={{ fontFamily: "satoshi-bold" }}>
            My Focus Areas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <skill.icon className="text-red-600" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-stone-800 mb-2" style={{ fontFamily: "satoshi-bold" }}>
                  {skill.title}
                </h3>
                <p className="text-stone-600" style={{ fontFamily: "satoshi-regular" }}>
                  {skill.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default About
