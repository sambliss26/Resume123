import React from 'react';

const ColorfulTemplate = ({ data }) => {
  return (
    <div className="template-colorful">
      <div className="sidebar-colorful">
        <div className="sidebar-header">
          <h1>{data.personal.name || 'Your Name'}</h1>
        </div>
        
        <div className="sidebar-section">
          <h2>Contact</h2>
          <p>{data.personal.email}</p>
          <p>{data.personal.phone}</p>
        </div>

        <div className="sidebar-section">
          <h2>Skills</h2>
          <p>{data.skills}</p>
        </div>
      </div>

      <div className="main-colorful">
        <div className="main-section">
          <h2>Profile</h2>
          <p>{data.personal.summary}</p>
        </div>

        <div className="main-section">
          <h2>Experience</h2>
          {data.experience.map((exp, index) => (
            <div key={index} className="item-colorful">
              <div className="item-header-colorful">
                <h3>{exp.role || 'Job Title'}</h3>
                <span className="duration-pill">{exp.duration}</span>
              </div>
              <h4>{exp.company || 'Company Name'}</h4>
              <p>{exp.description}</p>
            </div>
          ))}
        </div>

        <div className="main-section">
          <h2>Education</h2>
          {data.education.map((edu, index) => (
            <div key={index} className="item-colorful">
              <div className="item-header-colorful">
                <h3>{edu.degree || 'Degree'}</h3>
                <span className="duration-pill">{edu.duration}</span>
              </div>
              <h4>{edu.school || 'School Name'}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ColorfulTemplate;
