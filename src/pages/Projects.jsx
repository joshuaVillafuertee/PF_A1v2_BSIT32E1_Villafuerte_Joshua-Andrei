import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { HiCodeBadge, HiRocketLaunch, HiChip } from 'react-icons/hi2'

const Projects = () => {
  const projects = [
    {
      title: "React Portfolio",
      description: "A modern, responsive portfolio website built with React, Vite, and Tailwind CSS featuring smooth animations and component-based architecture.",
      image: "https://picsum.photos/600/400?random=1",
      tech: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
      github: "https://github.com/joshuaVillafuertee",
      demo: "#",
      icon: HiCodeBadge,
      color: "text-blue-500"
    },
    {
      title: "Authentication API",
      description: "RESTful API with JWT authentication system, user registration, login functionality, and secure token-based access control.",
      image: "https://picsum.photos/600/400?random=2",
      tech: ["Node.js", "JWT", "REST API", "Express"],
      github: "https://github.com/joshuaVillafuertee",
      demo: "#",
      icon: HiRocketLaunch,
      color: "text-green-500"
    },
    {
      title: "Resource Management API",
      description: "Comprehensive resource management system with CRUD operations, data validation, and efficient database integration.",
      image: "https://picsum.photos/600/400?random=3",
      tech: ["Node.js", "REST API", "Database", "MongoDB"],
      github: "https://github.com/joshuaVillafuertee",
      demo: "#",
      icon: HiChip,
      color: "text-purple-500"
    },
    {
      title: "Frontend Dashboard",
      description: "Interactive analytics dashboard with real-time data visualization, responsive design, and user-friendly interface.",
      image: "https://picsum.photos/600/400?random=4",
      tech: ["React", "Charts", "Bootstrap", "API Integration"],
      github: "https://github.com/joshuaVillafuertee",
      demo: "#",
      icon: HiCodeBadge,
      color: "text-orange-500"
    },
    {
      title: "E-commerce Platform",
      description: "Full-stack e-commerce solution with product catalog, shopping cart, and secure payment integration.",
      image: "https://picsum.photos/600/400?random=5",
      tech: ["React", "Node.js", "Express", "Stripe"],
      github: "https://github.com/joshuaVillafuertee",
      demo: "#",
      icon: HiRocketLaunch,
      color: "text-red-500"
    },
    {
      title: "Task Management App",
      description: "Collaborative task management application with real-time updates, drag-and-drop functionality, and team features.",
      image: "https://picsum.photos/600/400?random=6",
      tech: ["React", "Node.js", "Socket.io", "MongoDB"],
      github: "https://github.com/joshuaVillafuertee",
      demo: "#",
      icon: HiChip,
      color: "text-indigo-500"
    }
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
            My <span className="text-red-600">Projects</span>
          </h1>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto" style={{ fontFamily: "satoshi-regular" }}>
            A showcase of my technical skills and creative problem-solving through various web development projects
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
                      <project.icon className={`${project.color}`} size={20} />
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-stone-800 mb-3" style={{ fontFamily: "satoshi-bold" }}>
                    {project.title}
                  </h3>
                  
                  <p className="text-stone-600 mb-4 line-clamp-3" style={{ fontFamily: "satoshi-regular" }}>
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-red-100 text-red-700 text-sm rounded-full"
                        style={{ fontFamily: "satoshi-regular" }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-stone-600 hover:text-stone-800 transition-colors duration-300"
                    >
                      <FaGithub className="mr-2" size={20} />
                      <span style={{ fontFamily: "satoshi-medium" }}>View Code</span>
                    </a>
                    <a
                      href={project.demo}
                      className="flex items-center text-red-600 hover:text-red-700 transition-colors duration-300"
                    >
                      <span style={{ fontFamily: "satoshi-medium" }}>Live Demo</span>
                      <FaExternalLinkAlt className="ml-2" size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="bg-white p-8 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-bold text-stone-800 mb-4" style={{ fontFamily: "satoshi-bold" }}>
              Want to see more?
            </h2>
            <p className="text-stone-600 mb-6 max-w-2xl mx-auto" style={{ fontFamily: "satoshi-regular" }}>
              I have 31+ repositories on GitHub showcasing various projects, experiments, and learning exercises. 
              Feel free to explore my complete portfolio of work.
            </p>
            <a
              href="https://github.com/joshuaVillafuertee"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-3 bg-stone-800 text-white rounded-lg hover:bg-stone-700 transition-colors duration-300"
              style={{ fontFamily: "satoshi-medium" }}
            >
              <FaGithub className="mr-2" size={20} />
              Visit My GitHub
              <FaExternalLinkAlt className="ml-2" size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Projects
