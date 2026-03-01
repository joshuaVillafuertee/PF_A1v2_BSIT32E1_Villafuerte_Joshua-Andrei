import React from 'react';

const Hero = () => {
  return (
    <header id="home" className="hero">
      <div className="container">
        <img className="avatar mb-3 fade-in" src="/profile.jpg" alt="Joshua Andrei F. Villafuerte" />
        <h1 className="display-5 fw-bold fade-in">Hi, I'm <span className="text-primary">Joshua Andrei F. Villafuerte</span></h1>
        <p className="lead text-secondary mb-4 fade-in">Front-End Developer • React Enthusiast • Lifelong Learner</p>
        <div className="d-flex gap-2 justify-content-center fade-in">
          <a href="#projects" className="btn btn-primary btn-lg">
            <i className="bi bi-rocket-takeoff me-2"></i>View Projects
          </a>
          <a href="#contact" className="btn btn-outline-primary btn-lg">
            <i className="bi bi-envelope me-2"></i>Contact
          </a>
        </div>
        <div className="mt-4 d-flex gap-3 justify-content-center fade-in">
          <a className="text-muted fs-4 social-icon" href="https://github.com/joshuaVillafuertee" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><i className="bi bi-github"></i></a>
          <a className="text-muted fs-4 social-icon" href="https://www.facebook.com/joshua.villafuerte.319445/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
          <a className="text-muted fs-4 social-icon" href="https://x.com/Joshuaandr85951" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><i className="bi bi-twitter-x"></i></a>
        </div>
      </div>
    </header>
  );
};

export default Hero;
