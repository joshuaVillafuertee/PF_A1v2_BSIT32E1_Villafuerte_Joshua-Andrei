import React from 'react'
import { motion } from 'framer-motion'
import { FaReact, FaNodeJs, FaGitAlt, FaServer, FaDatabase, FaCode } from 'react-icons/fa'
import { SiJavascript, SiHtml5, SiCss3, SiTailwindcss } from 'react-icons/si'

const Skills = () => {
  const technicalSkills = [
    { name: "React.js", level: 85, icon: FaReact, color: "text-blue-500" },
    { name: "JavaScript (ES6+)", level: 80, icon: SiJavascript, color: "text-yellow-500" },
    { name: "HTML & CSS", level: 75, icon: SiHtml5, color: "text-orange-500" },
    { name: "Node.js", level: 70, icon: FaNodeJs, color: "text-green-500" }
  ]

  const otherSkills = [
    { icon: FaServer, name: "REST APIs", description: "Building scalable backend services" },
    { icon: FaDatabase, name: "JWT Authentication", description: "Secure token-based authentication" },
    { icon: FaGitAlt, name: "Git & GitHub", description: "Version control and collaboration" },
    { icon: SiTailwindcss, name: "Tailwind CSS", description: "Modern utility-first CSS framework" }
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
            Technical <span className="text-red-600">Skills</span>
          </h1>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto" style={{ fontFamily: "satoshi-regular" }}>
            Technical skills based on my project experience and academic background
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-stone-800 mb-8" style={{ fontFamily: "satoshi-bold" }}>
              Core Technologies
            </h2>
            <div className="space-y-6">
              {technicalSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="bg-white p-6 rounded-xl shadow-lg"
                >
                  <div className="flex items-center mb-4">
                    <skill.icon className={`${skill.color} mr-3`} size={24} />
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-semibold text-stone-800" style={{ fontFamily: "satoshi-medium" }}>
                          {skill.name}
                        </h3>
                        <span className="text-stone-600 text-sm" style={{ fontFamily: "satoshi-regular" }}>
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                          className="bg-gradient-to-r from-red-500 to-rose-500 h-3 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-stone-800 mb-8" style={{ fontFamily: "satoshi-bold" }}>
              Additional Expertise
            </h2>
            <div className="space-y-4">
              {otherSkills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <skill.icon className="text-red-600" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-stone-800 mb-2" style={{ fontFamily: "satoshi-medium" }}>
                        {skill.name}
                      </h3>
                      <p className="text-stone-600" style={{ fontFamily: "satoshi-regular" }}>
                        {skill.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-white p-8 rounded-2xl shadow-xl"
        >
          <h2 className="text-2xl font-bold text-stone-800 mb-6 text-center" style={{ fontFamily: "satoshi-bold" }}>
            Development Approach
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCode className="text-red-600" size={32} />
              </div>
              <h3 className="font-semibold text-stone-800 mb-2" style={{ fontFamily: "satoshi-medium" }}>
                Clean Code
              </h3>
              <p className="text-stone-600" style={{ fontFamily: "satoshi-regular" }}>
                Writing maintainable, scalable, and well-documented code
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaReact className="text-red-600" size={32} />
              </div>
              <h3 className="font-semibold text-stone-800 mb-2" style={{ fontFamily: "satoshi-medium" }}>
                Modern Stack
              </h3>
              <p className="text-stone-600" style={{ fontFamily: "satoshi-regular" }}>
                Using latest technologies and best practices
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaGitAlt className="text-red-600" size={32} />
              </div>
              <h3 className="font-semibold text-stone-800 mb-2" style={{ fontFamily: "satoshi-medium" }}>
                Version Control
              </h3>
              <p className="text-stone-600" style={{ fontFamily: "satoshi-regular" }}>
                Efficient collaboration and project management
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Skills
