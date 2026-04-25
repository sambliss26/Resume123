import React from 'react';
import { Trash2, PlusCircle, Star } from 'lucide-react';

const ResumeForm = ({ data, setData }) => {
  const handlePersonalChange = (field, value) => {
    setData({ ...data, personal: { ...data.personal, [field]: value } });
  };

  const handleArrayChange = (section, id, field, value) => {
    const newArray = data[section].map(item => 
      item.id === id ? { ...item, [field]: value } : item
    );
    setData({ ...data, [section]: newArray });
  };

  const addItem = (section, emptyItem) => {
    setData({
      ...data,
      [section]: [...data[section], { id: Date.now(), ...emptyItem }]
    });
  };

  const removeItem = (section, id) => {
    setData({
      ...data,
      [section]: data[section].filter(item => item.id !== id)
    });
  };

  const addCustomSection = () => {
    setData({
      ...data,
      customSections: [
        ...data.customSections, 
        { id: Date.now(), title: 'New Section', items: [{ id: Date.now()+1, title: '', description: '' }] }
      ]
    });
  };

  const handleCustomSectionTitle = (sectionId, value) => {
    const newSections = data.customSections.map(sec => 
      sec.id === sectionId ? { ...sec, title: value } : sec
    );
    setData({ ...data, customSections: newSections });
  };

  const addCustomSectionItem = (sectionId) => {
    const newSections = data.customSections.map(sec => {
      if (sec.id === sectionId) {
        return { ...sec, items: [...sec.items, { id: Date.now(), title: '', description: '' }] };
      }
      return sec;
    });
    setData({ ...data, customSections: newSections });
  };

  const handleCustomSectionItem = (sectionId, itemId, field, value) => {
    const newSections = data.customSections.map(sec => {
      if (sec.id === sectionId) {
        const newItems = sec.items.map(item => 
          item.id === itemId ? { ...item, [field]: value } : item
        );
        return { ...sec, items: newItems };
      }
      return sec;
    });
    setData({ ...data, customSections: newSections });
  };

  const removeCustomSectionItem = (sectionId, itemId) => {
    const newSections = data.customSections.map(sec => {
      if (sec.id === sectionId) {
        return { ...sec, items: sec.items.filter(item => item.id !== itemId) };
      }
      return sec;
    });
    setData({ ...data, customSections: newSections });
  };

  const removeCustomSection = (sectionId) => {
    setData({
      ...data,
      customSections: data.customSections.filter(sec => sec.id !== sectionId)
    });
  };

  return (
    <div className="form-container">
      <div className="form-header-group">
        <h2>Personal Details</h2>
      </div>
      <div className="form-group">
        <label>Full Name</label>
        <input type="text" value={data.personal.name} onChange={(e) => handlePersonalChange('name', e.target.value)} placeholder="John Doe" />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label>Email</label>
          <input type="email" value={data.personal.email} onChange={(e) => handlePersonalChange('email', e.target.value)} placeholder="john@example.com" />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input type="text" value={data.personal.phone} onChange={(e) => handlePersonalChange('phone', e.target.value)} placeholder="+1 234 567 8900" />
        </div>
      </div>
      <div className="form-group">
        <label>Professional Summary</label>
        <textarea value={data.personal.summary} onChange={(e) => handlePersonalChange('summary', e.target.value)} placeholder="A brief summary of your professional background..." rows="3"></textarea>
      </div>

      <div className="form-header-group">
        <h2>Experience</h2>
      </div>
      {data.experience.map((exp) => (
        <div key={exp.id} className="form-section-card">
          <div className="card-header-action">
            <button className="btn-icon text-danger" onClick={() => removeItem('experience', exp.id)} title="Remove Experience"><Trash2 size={18} /></button>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Role / Job Title</label>
              <input type="text" value={exp.role} onChange={(e) => handleArrayChange('experience', exp.id, 'role', e.target.value)} placeholder="Software Engineer" />
            </div>
            <div className="form-group">
              <label>Company</label>
              <input type="text" value={exp.company} onChange={(e) => handleArrayChange('experience', exp.id, 'company', e.target.value)} placeholder="Tech Corp" />
            </div>
          </div>
          <div className="form-group">
            <label>Duration</label>
            <input type="text" value={exp.duration} onChange={(e) => handleArrayChange('experience', exp.id, 'duration', e.target.value)} placeholder="Jan 2020 - Present" />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea value={exp.description} onChange={(e) => handleArrayChange('experience', exp.id, 'description', e.target.value)} placeholder="Describe your responsibilities and achievements..." rows="3"></textarea>
          </div>
        </div>
      ))}
      <button className="btn-secondary" onClick={() => addItem('experience', { company: '', role: '', duration: '', description: '' })}>
        <PlusCircle size={16} /> Add Experience
      </button>

      <div className="form-header-group" style={{ marginTop: '2.5rem' }}>
        <h2>Education</h2>
      </div>
      {data.education.map((edu) => (
        <div key={edu.id} className="form-section-card">
           <div className="card-header-action">
            <button className="btn-icon text-danger" onClick={() => removeItem('education', edu.id)} title="Remove Education"><Trash2 size={18} /></button>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Degree</label>
              <input type="text" value={edu.degree} onChange={(e) => handleArrayChange('education', edu.id, 'degree', e.target.value)} placeholder="B.S. Computer Science" />
            </div>
            <div className="form-group">
              <label>School</label>
              <input type="text" value={edu.school} onChange={(e) => handleArrayChange('education', edu.id, 'school', e.target.value)} placeholder="University Name" />
            </div>
          </div>
          <div className="form-group">
            <label>Duration</label>
            <input type="text" value={edu.duration} onChange={(e) => handleArrayChange('education', edu.id, 'duration', e.target.value)} placeholder="2016 - 2020" />
          </div>
        </div>
      ))}
      <button className="btn-secondary" onClick={() => addItem('education', { school: '', degree: '', duration: '' })}>
        <PlusCircle size={16} /> Add Education
      </button>

      <div className="form-header-group" style={{ marginTop: '2.5rem' }}>
        <h2>Skills</h2>
      </div>
      <div className="skills-container">
        {data.skills.map((skill) => (
          <div key={skill.id} className="skill-row">
            <div className="form-group" style={{ marginBottom: 0, flex: 2 }}>
              <input type="text" value={skill.name} onChange={(e) => handleArrayChange('skills', skill.id, 'name', e.target.value)} placeholder="Skill name (e.g. React)" />
            </div>
            <div className="skill-level-selector" style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '5px' }}>
              {[1, 2, 3, 4, 5].map(level => (
                <Star 
                  key={level} 
                  size={20} 
                  className={level <= skill.level ? 'star-filled' : 'star-empty'} 
                  onClick={() => handleArrayChange('skills', skill.id, 'level', level)}
                  style={{ cursor: 'pointer' }}
                />
              ))}
            </div>
            <button className="btn-icon text-danger" onClick={() => removeItem('skills', skill.id)}><Trash2 size={18} /></button>
          </div>
        ))}
      </div>
      <button className="btn-secondary mt-2" onClick={() => addItem('skills', { name: '', level: 3 })}>
        <PlusCircle size={16} /> Add Skill
      </button>

      <div className="form-header-group" style={{ marginTop: '2.5rem' }}>
        <h2>Custom Sections</h2>
      </div>
      {data.customSections.map((sec) => (
        <div key={sec.id} className="form-section-card custom-section">
          <div className="card-header-action title-row">
            <input type="text" className="section-title-input" value={sec.title} onChange={(e) => handleCustomSectionTitle(sec.id, e.target.value)} placeholder="Section Title (e.g. Certifications)" />
            <button className="btn-icon text-danger" onClick={() => removeCustomSection(sec.id)}><Trash2 size={18} /></button>
          </div>
          
          {sec.items.map(item => (
            <div key={item.id} className="custom-item-card">
              <div className="card-header-action" style={{ padding: 0 }}>
                <button className="btn-icon text-danger" onClick={() => removeCustomSectionItem(sec.id, item.id)}><Trash2 size={16} /></button>
              </div>
              <div className="form-group">
                <input type="text" value={item.title} onChange={(e) => handleCustomSectionItem(sec.id, item.id, 'title', e.target.value)} placeholder="Item Title" />
              </div>
              <div className="form-group">
                <textarea value={item.description} onChange={(e) => handleCustomSectionItem(sec.id, item.id, 'description', e.target.value)} placeholder="Description..." rows="2"></textarea>
              </div>
            </div>
          ))}
          <button className="btn-ghost" onClick={() => addCustomSectionItem(sec.id)}>
             <PlusCircle size={14} /> Add Item
          </button>
        </div>
      ))}
      <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={addCustomSection}>
        <PlusCircle size={16} /> Add New Section
      </button>

    </div>
  );
};

export default ResumeForm;
