import React from 'react';

const Skills = () => {
  return (
    <section id="skills" className="bg-light">
      <div className="container">
        <h2 className="text-center accent-underline">Skills</h2>
        <p className="text-center text-secondary mt-3 mb-5">Technical skills based on my project experience.</p>
        <div className="row g-4">
          <div className="col-md-6">
            <div className="mb-3">
              <div className="d-flex justify-content-between">
                <span className="fw-semibold">React.js</span><span className="text-secondary">85%</span>
              </div>
              <div className="progress" role="progressbar" aria-label="React.js" aria-valuenow="85" aria-valuemin="0" aria-valuemax="100">
                <div className="progress-bar bg-primary" style={{width: '85%'}}></div>
              </div>
            </div>
            <div className="mb-3">
              <div className="d-flex justify-content-between">
                <span className="fw-semibold">JavaScript (ES6+)</span><span className="text-secondary">80%</span>
              </div>
              <div className="progress" role="progressbar" aria-label="JavaScript" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100">
                <div className="progress-bar bg-primary" style={{width: '80%'}}></div>
              </div>
            </div>
            <div className="mb-3">
              <div className="d-flex justify-content-between">
                <span className="fw-semibold">HTML & CSS</span><span className="text-secondary">75%</span>
              </div>
              <div className="progress" role="progressbar" aria-label="HTML and CSS" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                <div className="progress-bar bg-primary" style={{width: '75%'}}></div>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <ul className="list-group shadow-sm">
              <li className="list-group-item d-flex align-items-center">
                <i className="bi bi-code-slash text-primary fs-4 me-3"></i> REST APIs
              </li>
              <li className="list-group-item d-flex align-items-center">
                <i className="bi bi-shield-lock text-success fs-4 me-3"></i> JWT Authentication
              </li>
              <li className="list-group-item d-flex align-items-center">
                <i className="bi bi-server text-warning fs-4 me-3"></i> Node.js
              </li>
              <li className="list-group-item d-flex align-items-center">
                <i className="bi bi-git text-danger fs-4 me-3"></i> Git & GitHub
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
