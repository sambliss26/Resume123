import React from 'react';

const PlainTemplate = ({ data }) => {
  return (
    <div className="template-plain">
      <div className="header-plain">
        <h1>{data.personal.name || 'Your Name'}</h1>
        <p>{data.personal.email} | {data.personal.phone}</p>
      </div>

      <div className="section-plain">
        <h2>Professional Summary</h2>
        <p>{data.personal.summary}</p>
      </div>

      <div className="section-plain">
        <h2>Experience</h2>
        {data.experience.map((exp, index) => (
          <div key={index} className="item-plain">
            <div className="item-header">
              <h3>{exp.role || 'Job Title'}</h3>
              <span>{exp.duration}</span>
            </div>
            <h4>{exp.company || 'Company Name'}</h4>
            <p>{exp.description}</p>
          </div>
        ))}
      </div>

      <div className="section-plain">
        <h2>Education</h2>
        {data.education.map((edu, index) => (
          <div key={index} className="item-plain">
            <div className="item-header">
              <h3>{edu.degree || 'Degree'}</h3>
              <span>{edu.duration}</span>
            </div>
            <h4>{edu.school || 'School Name'}</h4>
          </div>
        ))}
      </div>

      <div className="section-plain">
        <h2>Skills</h2>
        <p>{data.skills}</p>
      </div>
    </div>
  );
};

export default PlainTemplate;
