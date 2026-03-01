import React from 'react';

const About = () => {
  return (
    <section id="about">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-6">
            <img className="img-fluid rounded-4 shadow-sm slide-in-left"
                 src="/profile.jpg"
                 alt="Joshua Andrei Villafuerte" />
          </div>
          <div className="col-lg-6">
            <h2 className="accent-underline slide-in-right">About Me</h2>
            <h3 className="accent-text slide-in-right">My Story</h3>
            <p className="mt-3 text-secondary slide-in-right">
              I'm a passionate BSIT student with 3 years of college experience, specializing in modern web development. I enjoy building full-stack applications with clean code and creating seamless user experiences.
            </p>
            <p className="mt-3 text-secondary slide-in-right">
              My journey in web development started with curiosity and evolved into a passion for creating innovative solutions. I specialize in React.js frontend development and Node.js backend systems.
            </p>
            <ul className="list-unstyled text-secondary slide-in-right">
              <li className="mb-2">3 years of Computer Science education</li>
              <li className="mb-2">Strong expertise in REST APIs and JWT Authentication</li>
              <li className="mb-2">Proficient in Node.js backend development</li>
              <li className="mb-2">Expert in Git & GitHub with 31+ repositories</li>
            </ul>
            <a href="#projects" className="btn btn-outline-primary slide-in-right">
              <i className="bi bi-grid-3x3-gap me-2"></i>See My Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
