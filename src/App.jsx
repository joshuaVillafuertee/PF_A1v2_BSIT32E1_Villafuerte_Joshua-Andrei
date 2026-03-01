import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'

function App() {
  useEffect(() => {
    // Smooth scrolling for navigation links
    const handleSmoothScroll = (e) => {
      e.preventDefault()
      const targetId = e.target.getAttribute('href')
      const targetElement = document.querySelector(targetId)
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }
    }

    // Add click event listeners to all anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]')
    anchorLinks.forEach(link => {
      link.addEventListener('click', handleSmoothScroll)
    })

    // Cleanup event listeners
    return () => {
      anchorLinks.forEach(link => {
        link.removeEventListener('click', handleSmoothScroll)
      })
    }
  }, [])

  useEffect(() => {
    // Add scroll animations
    const handleScroll = () => {
      const scrolled = window.scrollY
      
      // Animate elements as they come into view
      const elements = document.querySelectorAll('section')
      elements.forEach(element => {
        const elementTop = element.offsetTop
        const elementHeight = element.offsetHeight
        
        if (scrolled >= elementTop - 100) {
          element.style.opacity = '1'
          element.style.transform = 'translateY(0)'
        }
      })
    }

    // Initial setup for scroll animations
    const elements = document.querySelectorAll('section')
    elements.forEach(element => {
      element.style.opacity = '0'
      element.style.transform = 'translateY(30px)'
      element.style.transition = 'all 0.8s ease'
    })

    // Make first section visible immediately
    const firstSection = document.querySelector('section')
    if (firstSection) {
      firstSection.style.opacity = '1'
      firstSection.style.transform = 'translateY(0)'
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <Router>
      <div style={{ minHeight: '100vh', backgroundColor: '#fef2f2' }}>
        {/* Header */}
        <header style={{ 
          backgroundColor: '#fef2f2', 
          padding: '1rem', 
          borderBottom: '2px solid #1f2937', 
          position: 'sticky', 
          top: 0, 
          zIndex: 50,
          transition: 'all 0.3s ease'
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937' }}>
              Villafuerte
            </h1>
            <nav style={{ display: 'flex', gap: '2rem' }}>
              <a href="#about" style={{ color: '#374151', textDecoration: 'none', transition: 'color 0.3s ease' }}>About Me</a>
              <a href="#skills" style={{ color: '#374151', textDecoration: 'none', transition: 'color 0.3s ease' }}>Skills</a>
              <a href="#projects" style={{ color: '#374151', textDecoration: 'none', transition: 'color 0.3s ease' }}>Projects</a>
              <a href="#contact" style={{ color: '#374151', textDecoration: 'none', transition: 'color 0.3s ease' }}>Contact</a>
            </nav>
          </div>
        </header>
        
        {/* Hero Section */}
        <section style={{ 
          minHeight: '100vh', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          padding: '2rem',
          opacity: 1,
          transform: 'translateY(0)',
          transition: 'all 0.8s ease'
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{ marginBottom: '2rem' }}>
              <img 
                src="/profile.jpg" 
                alt="Joshua Andrei Villafuerte" 
                style={{ 
                  width: '150px', 
                  height: '150px', 
                  borderRadius: '50%', 
                  objectFit: 'cover',
                  border: '4px solid #dc2626',
                  boxShadow: '0 4px 12px rgba(220, 38, 38, 0.15)'
                }}
              />
            </div>
            <h2 style={{ 
              fontSize: '3rem', 
              fontWeight: 'bold', 
              color: '#1f2937', 
              marginBottom: '1rem',
              transition: 'all 0.8s ease 0.2s'
            }}>
              Joshua Andrei F. Villafuerte
            </h2>
            <p style={{ 
              fontSize: '1.5rem', 
              color: '#4b5563', 
              marginBottom: '2rem',
              transition: 'all 0.8s ease 0.4s'
            }}>
              Front-End Developer • React Enthusiast • Full-Stack Developer
            </p>
            <p style={{ 
              fontSize: '1.125rem', 
              color: '#4b5563', 
              marginBottom: '2rem', 
              maxWidth: '600px', 
              margin: '0 auto 2rem',
              transition: 'all 0.8s ease 0.6s'
            }}>
              A passionate BSIT student with 3 years of college experience, specializing in modern web development.
              I enjoy building full-stack applications with clean code and creating seamless user experiences.
            </p>
            <div style={{ 
              display: 'flex', 
              gap: '1rem', 
              justifyContent: 'center', 
              marginBottom: '2rem',
              transition: 'all 0.8s ease 0.8s'
            }}>
              <a 
                href="#projects" 
                style={{ 
                  backgroundColor: '#1f2937', 
                  color: 'white', 
                  padding: '0.75rem 2rem', 
                  borderRadius: '0.5rem', 
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  display: 'inline-block'
                }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = '#374151'
                  e.target.style.transform = 'translateY(-2px)'
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = '#1f2937'
                  e.target.style.transform = 'translateY(0)'
                }}
              >
                View Projects
              </a>
              <a 
                href="#about" 
                style={{ 
                  border: '2px solid #1f2937', 
                  color: '#1f2937', 
                  padding: '0.75rem 2rem', 
                  borderRadius: '0.5rem', 
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  display: 'inline-block'
                }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = '#1f2937'
                  e.target.style.color = 'white'
                  e.target.style.transform = 'translateY(-2px)'
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = 'transparent'
                  e.target.style.color = '#1f2937'
                  e.target.style.transform = 'translateY(0)'
                }}
              >
                About Me
              </a>
            </div>
            <div style={{ 
              display: 'flex', 
              gap: '1.5rem', 
              justifyContent: 'center',
              transition: 'all 0.8s ease 1s'
            }}>
              <a 
                href="https://github.com/joshuaVillafuertee" 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ 
                  color: '#4b5563',
                  transition: 'all 0.3s ease',
                  display: 'inline-block'
                }}
                onMouseOver={(e) => {
                  e.target.style.color = '#1f2937'
                  e.target.style.transform = 'translateY(-3px) rotate(5deg)'
                }}
                onMouseOut={(e) => {
                  e.target.style.color = '#4b5563'
                  e.target.style.transform = 'translateY(0) rotate(0)'
                }}
              >
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a 
                href="https://www.facebook.com/joshua.villafuerte.319445/" 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ 
                  color: '#4b5563',
                  transition: 'all 0.3s ease',
                  display: 'inline-block'
                }}
                onMouseOver={(e) => {
                  e.target.style.color = '#1f2937'
                  e.target.style.transform = 'translateY(-3px) rotate(5deg)'
                }}
                onMouseOut={(e) => {
                  e.target.style.color = '#4b5563'
                  e.target.style.transform = 'translateY(0) rotate(0)'
                }}
              >
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a 
                href="https://x.com/Joshuaandr85951" 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ 
                  color: '#4b5563',
                  transition: 'all 0.3s ease',
                  display: 'inline-block'
                }}
                onMouseOver={(e) => {
                  e.target.style.color = '#1f2937'
                  e.target.style.transform = 'translateY(-3px) rotate(5deg)'
                }}
                onMouseOut={(e) => {
                  e.target.style.color = '#4b5563'
                  e.target.style.transform = 'translateY(0) rotate(0)'
                }}
              >
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" style={{ 
          padding: '5rem 2rem', 
          backgroundColor: 'white',
          opacity: 0,
          transform: 'translateY(30px)',
          transition: 'all 0.8s ease'
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ 
              fontSize: '3rem', 
              fontWeight: 'bold', 
              color: '#1f2937', 
              textAlign: 'center', 
              marginBottom: '3rem',
              transition: 'all 0.8s ease 0.2s'
            }}>
              About <span style={{ color: '#dc2626' }}>Me</span>
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
              <div style={{ transition: 'all 0.8s ease 0.4s' }}>
                <img 
                  src="/PICTURE2.jpg" 
                  alt="About me" 
                  style={{ 
                    width: '100%', 
                    borderRadius: '1rem',
                    transition: 'transform 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'}
                  onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                />
              </div>
              <div style={{ transition: 'all 0.8s ease 0.6s' }}>
                <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '1.5rem' }}>My Story</h3>
                <p style={{ color: '#4b5563', lineHeight: '1.6', marginBottom: '1rem' }}>
                  I'm a passionate BSIT student with 3 years of college experience, specializing in modern web development. 
                  I enjoy building full-stack applications with clean code and creating seamless user experiences.
                </p>
                <p style={{ color: '#4b5563', lineHeight: '1.6', marginBottom: '2rem' }}>
                  My journey in web development started with curiosity and evolved into a passion for creating 
                  innovative solutions. I specialize in React.js frontend development and Node.js backend systems.
                </p>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  <li style={{ display: 'flex', alignItems: 'center', marginBottom: '0.75rem', color: '#4b5563', transition: 'all 0.3s ease' }}>
                    3 years of Computer Science education
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', marginBottom: '0.75rem', color: '#4b5563', transition: 'all 0.3s ease 0.1s' }}>
                    Strong expertise in REST APIs and JWT Authentication
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', marginBottom: '0.75rem', color: '#4b5563', transition: 'all 0.3s ease 0.2s' }}>
                    Proficient in Node.js backend development
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', marginBottom: '0.75rem', color: '#4b5563', transition: 'all 0.3s ease 0.3s' }}>
                    Expert in Git & GitHub with 31+ repositories
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" style={{ 
          padding: '5rem 2rem', 
          backgroundColor: '#fef2f2',
          opacity: 0,
          transform: 'translateY(30px)',
          transition: 'all 0.8s ease'
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ 
              fontSize: '3rem', 
              fontWeight: 'bold', 
              color: '#1f2937', 
              textAlign: 'center', 
              marginBottom: '3rem',
              transition: 'all 0.8s ease 0.2s'
            }}>
              Technical <span style={{ color: '#dc2626' }}>Skills</span>
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
              <div style={{ transition: 'all 0.8s ease 0.4s' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '2rem' }}>Core Technologies</h3>
                <div style={{ 
                  backgroundColor: 'white', 
                  padding: '1.5rem', 
                  borderRadius: '0.75rem', 
                  marginBottom: '1rem', 
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: '600', color: '#1f2937' }}>React.js</span>
                    <span style={{ color: '#4b5563' }}>85%</span>
                  </div>
                  <div style={{ backgroundColor: '#e5e7eb', height: '8px', borderRadius: '4px' }}>
                    <div style={{ backgroundColor: '#dc2626', height: '8px', borderRadius: '4px', width: '85%' }}></div>
                  </div>
                </div>
                <div style={{ 
                  backgroundColor: 'white', 
                  padding: '1.5rem', 
                  borderRadius: '0.75rem', 
                  marginBottom: '1rem', 
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: '600', color: '#1f2937' }}>JavaScript (ES6+)</span>
                    <span style={{ color: '#4b5563' }}>80%</span>
                  </div>
                  <div style={{ backgroundColor: '#e5e7eb', height: '8px', borderRadius: '4px' }}>
                    <div style={{ backgroundColor: '#dc2626', height: '8px', borderRadius: '4px', width: '80%' }}></div>
                  </div>
                </div>
                <div style={{ 
                  backgroundColor: 'white', 
                  padding: '1.5rem', 
                  borderRadius: '0.75rem', 
                  marginBottom: '1rem', 
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: '600', color: '#1f2937' }}>Node.js</span>
                    <span style={{ color: '#4b5563' }}>70%</span>
                  </div>
                  <div style={{ backgroundColor: '#e5e7eb', height: '8px', borderRadius: '4px' }}>
                    <div style={{ backgroundColor: '#dc2626', height: '8px', borderRadius: '4px', width: '70%' }}></div>
                  </div>
                </div>
              </div>
              <div style={{ transition: 'all 0.8s ease 0.6s' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '2rem' }}>Additional Expertise</h3>
                <div style={{ 
                  backgroundColor: 'white', 
                  padding: '1.5rem', 
                  borderRadius: '0.75rem', 
                  marginBottom: '1rem', 
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease'
                }}>
                  <h4 style={{ fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem' }}>
                    REST APIs
                  </h4>
                  <p style={{ color: '#4b5563' }}>Building scalable backend services</p>
                </div>
                <div style={{ 
                  backgroundColor: 'white', 
                  padding: '1.5rem', 
                  borderRadius: '0.75rem', 
                  marginBottom: '1rem', 
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease'
                }}>
                  <h4 style={{ fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem' }}>
                    JWT Authentication
                  </h4>
                  <p style={{ color: '#4b5563' }}>Secure token-based authentication</p>
                </div>
                <div style={{ 
                  backgroundColor: 'white', 
                  padding: '1.5rem', 
                  borderRadius: '0.75rem', 
                  marginBottom: '1rem', 
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease'
                }}>
                  <h4 style={{ fontWeight: '600', color: '#1f2937', marginBottom: '0.5rem' }}>
                    Git & GitHub
                  </h4>
                  <p style={{ color: '#4b5563' }}>Version control and collaboration</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" style={{ 
          padding: '5rem 2rem', 
          backgroundColor: 'white',
          opacity: 0,
          transform: 'translateY(30px)',
          transition: 'all 0.8s ease'
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ 
              fontSize: '3rem', 
              fontWeight: 'bold', 
              color: '#1f2937', 
              textAlign: 'center', 
              marginBottom: '3rem',
              transition: 'all 0.8s ease 0.2s'
            }}>
              My <span style={{ color: '#dc2626' }}>Projects</span>
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
              <div style={{ 
                backgroundColor: 'white', 
                borderRadius: '1rem', 
                overflow: 'hidden', 
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease'
              }}>
                <img 
                  src="/Project 1.jpg" 
                  alt="Pokedex" 
                  style={{ 
                    width: '100%', 
                    height: '200px', 
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                />
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '1rem' }}>
                    Pokedex
                  </h3>
                  <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                    <a href="https://github.com/joshuaVillafuertee" target="_blank" rel="noopener noreferrer" style={{ color: '#4b5563', textDecoration: 'none', transition: 'color 0.3s ease' }}>View Project</a>
                  </div>
                </div>
              </div>
              <div style={{ 
                backgroundColor: 'white', 
                borderRadius: '1rem', 
                overflow: 'hidden', 
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease'
              }}>
                <img 
                  src="/Project 2.jpg" 
                  alt="Out Music" 
                  style={{ 
                    width: '100%', 
                    height: '200px', 
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                />
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '1rem' }}>
                    Out Music
                  </h3>
                  <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                    <a href="https://github.com/joshuaVillafuertee" target="_blank" rel="noopener noreferrer" style={{ color: '#4b5563', textDecoration: 'none', transition: 'color 0.3s ease' }}>View Project</a>
                  </div>
                </div>
              </div>
              <div style={{ 
                backgroundColor: 'white', 
                borderRadius: '1rem', 
                overflow: 'hidden', 
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease'
              }}>
                <img 
                  src="/Project 3.png" 
                  alt="Anime Website" 
                  style={{ 
                    width: '100%', 
                    height: '200px', 
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                  onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                />
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '1rem' }}>
                    Anime Website
                  </h3>
                  <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                    <a href="https://github.com/joshuaVillafuertee" target="_blank" rel="noopener noreferrer" style={{ color: '#4b5563', textDecoration: 'none', transition: 'color 0.3s ease' }}>View Project</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" style={{ 
          padding: '5rem 2rem', 
          backgroundColor: '#fef2f2',
          opacity: 0,
          transform: 'translateY(30px)',
          transition: 'all 0.8s ease'
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ 
              fontSize: '3rem', 
              fontWeight: 'bold', 
              color: '#1f2937', 
              textAlign: 'center', 
              marginBottom: '3rem',
              transition: 'all 0.8s ease 0.2s'
            }}>
              Let's <span style={{ color: '#dc2626' }}>Work Together</span>
            </h2>
            <p style={{ 
              fontSize: '1.25rem', 
              color: '#4b5563', 
              marginBottom: '3rem', 
              maxWidth: '600px', 
              margin: '0 auto 3rem',
              transition: 'all 0.8s ease 0.4s'
            }}>
              I'm always interested in hearing about new projects and opportunities. 
              Whether you have a question or just want to say hi, feel free to reach out!
            </p>
            
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(3, 1fr)', 
              gap: '2rem', 
              marginBottom: '3rem',
              transition: 'all 0.8s ease 0.6s'
            }}>
              <div style={{ 
                backgroundColor: 'white', 
                padding: '2rem', 
                borderRadius: '1rem', 
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📧</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '0.5rem' }}>Email</h3>
                <p style={{ color: '#4b5563' }}>joshuaandreivillafuerte3@gmail.com</p>
              </div>
              <div style={{ 
                backgroundColor: 'white', 
                padding: '2rem', 
                borderRadius: '1rem', 
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📱</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '0.5rem' }}>Phone</h3>
                <p style={{ color: '#4b5563' }}>+63 912 345 6789</p>
              </div>
              <div style={{ 
                backgroundColor: 'white', 
                padding: '2rem', 
                borderRadius: '1rem', 
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📍</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '0.5rem' }}>Location</h3>
                <p style={{ color: '#4b5563' }}>Philippines</p>
              </div>
            </div>
            
            <div style={{ 
              display: 'flex', 
              gap: '1rem', 
              justifyContent: 'center',
              transition: 'all 0.8s ease 0.8s'
            }}>
              <a 
                href="mailto:joshuaandreivillafuerte3@gmail.com" 
                style={{ 
                  backgroundColor: '#dc2626', 
                  color: 'white', 
                  padding: '1rem 3rem', 
                  borderRadius: '0.5rem', 
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  display: 'inline-block',
                  fontSize: '1.125rem',
                  fontWeight: '600'
                }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = '#b91c1c'
                  e.target.style.transform = 'translateY(-2px)'
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = '#dc2626'
                  e.target.style.transform = 'translateY(0)'
                }}
              >
                Hire Me
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer style={{ 
          backgroundColor: '#111827', 
          color: 'white', 
          padding: '3rem 2rem',
          opacity: 0,
          transform: 'translateY(30px)',
          transition: 'all 0.8s ease'
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Villafuerte</h3>
            <p style={{ color: '#9ca3af', marginBottom: '2rem' }}>
              A passionate BSIT student specializing in modern web development
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
              <a 
                href="https://github.com/joshuaVillafuertee" 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ 
                  color: '#9ca3af',
                  transition: 'all 0.3s ease',
                  display: 'inline-block'
                }}
                onMouseOver={(e) => {
                  e.target.style.color = 'white'
                  e.target.style.transform = 'translateY(-3px)'
                }}
                onMouseOut={(e) => {
                  e.target.style.color = '#9ca3af'
                  e.target.style.transform = 'translateY(0)'
                }}
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a 
                href="https://www.facebook.com/joshua.villafuerte.319445/" 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ 
                  color: '#9ca3af',
                  transition: 'all 0.3s ease',
                  display: 'inline-block'
                }}
                onMouseOver={(e) => {
                  e.target.style.color = 'white'
                  e.target.style.transform = 'translateY(-3px)'
                }}
                onMouseOut={(e) => {
                  e.target.style.color = '#9ca3af'
                  e.target.style.transform = 'translateY(0)'
                }}
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a 
                href="https://x.com/Joshuaandr85951" 
                target="_blank" 
                rel="noopener noreferrer" 
                style={{ 
                  color: '#9ca3af',
                  transition: 'all 0.3s ease',
                  display: 'inline-block'
                }}
                onMouseOver={(e) => {
                  e.target.style.color = 'white'
                  e.target.style.transform = 'translateY(-3px)'
                }}
                onMouseOut={(e) => {
                  e.target.style.color = '#9ca3af'
                  e.target.style.transform = 'translateY(0)'
                }}
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
            </div>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
              © {new Date().getFullYear()} Joshua Andrei F. Villafuerte. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App
