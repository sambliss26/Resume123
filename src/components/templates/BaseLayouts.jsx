import React from 'react';

const SkillDots = ({ level, color }) => (
  <div className="skill-dots">
    {[1, 2, 3, 4, 5].map(i => (
      <div 
        key={i} 
        className={`skill-dot ${i <= level ? 'filled' : 'empty'}`} 
        style={{ backgroundColor: color }}
      />
    ))}
  </div>
);

const Section = ({ title, children, titleColor, borderColor }) => (
  <div className="resume-section">
    <h2 className="resume-section-title" style={{ color: titleColor, borderBottom: borderColor ? `2px solid ${borderColor}` : 'none', paddingBottom: borderColor ? '5px' : '0' }}>
      {title}
    </h2>
    {children}
  </div>
);

// 1. Classic Layout (Top-to-bottom)
export const ClassicLayout = ({ data, theme }) => (
  <div style={{ padding: '40px 50px', fontFamily: theme.font, color: theme.text, backgroundColor: theme.bg }}>
    <div style={{ textAlign: 'center', borderBottom: `2px solid ${theme.primary}`, paddingBottom: '20px', marginBottom: '30px' }}>
      <h1 style={{ fontSize: '32px', color: theme.primary, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '10px' }}>{data.personal.name || 'Your Name'}</h1>
      <p style={{ fontSize: '14px', color: theme.secondary }}>{data.personal.email} | {data.personal.phone}</p>
    </div>

    {data.personal.summary && (
      <Section title="Professional Summary" titleColor={theme.primary} borderColor={theme.secondary}>
        <p style={{ fontSize: '14px', lineHeight: 1.6 }}>{data.personal.summary}</p>
      </Section>
    )}

    <Section title="Experience" titleColor={theme.primary} borderColor={theme.secondary}>
      {data.experience.map(exp => (
        <div key={exp.id} className="resume-item">
          <div className="resume-item-header">
            <span className="resume-item-title" style={{ color: theme.primary }}>{exp.role || 'Job Title'}</span>
            <span className="resume-item-date">{exp.duration}</span>
          </div>
          <div className="resume-item-subtitle" style={{ color: theme.secondary, marginBottom: '5px' }}>{exp.company || 'Company'}</div>
          <p style={{ fontSize: '13px', lineHeight: 1.5 }}>{exp.description}</p>
        </div>
      ))}
    </Section>

    <Section title="Education" titleColor={theme.primary} borderColor={theme.secondary}>
      {data.education.map(edu => (
        <div key={edu.id} className="resume-item">
          <div className="resume-item-header">
            <span className="resume-item-title" style={{ color: theme.primary }}>{edu.degree || 'Degree'}</span>
            <span className="resume-item-date">{edu.duration}</span>
          </div>
          <div className="resume-item-subtitle" style={{ color: theme.secondary }}>{edu.school || 'School'}</div>
        </div>
      ))}
    </Section>

    <Section title="Skills" titleColor={theme.primary} borderColor={theme.secondary}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        {data.skills.map(skill => (
          <div key={skill.id} className="resume-skill-item">
            <span style={{ fontSize: '14px' }}>{skill.name || 'Skill'}</span>
            <SkillDots level={skill.level} color={theme.primary} />
          </div>
        ))}
      </div>
    </Section>

    {data.customSections.map(sec => (
      <Section key={sec.id} title={sec.title || 'Custom Section'} titleColor={theme.primary} borderColor={theme.secondary}>
        {sec.items.map(item => (
          <div key={item.id} className="resume-item">
             <div className="resume-item-title" style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>{item.title}</div>
             <p style={{ fontSize: '13px', lineHeight: 1.5 }}>{item.description}</p>
          </div>
        ))}
      </Section>
    ))}
  </div>
);

// 2. Sidebar Layout (Left column small, right column large)
export const SidebarLayout = ({ data, theme }) => (
  <div style={{ display: 'flex', height: '100%', minHeight: '297mm', fontFamily: theme.font, color: theme.text }}>
    <div style={{ width: '35%', backgroundColor: theme.primary, color: theme.bg, padding: '40px 30px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '10px', lineHeight: 1.2 }}>{data.personal.name || 'Your Name'}</h1>
      
      <div style={{ marginTop: '40px' }}>
        <h2 style={{ fontSize: '16px', textTransform: 'uppercase', letterSpacing: '1.5px', borderBottom: `2px solid rgba(255,255,255,0.3)`, paddingBottom: '8px', marginBottom: '15px' }}>Contact</h2>
        <p style={{ fontSize: '13px', marginBottom: '8px' }}>{data.personal.email}</p>
        <p style={{ fontSize: '13px', marginBottom: '8px' }}>{data.personal.phone}</p>
      </div>

      <div style={{ marginTop: '40px' }}>
        <h2 style={{ fontSize: '16px', textTransform: 'uppercase', letterSpacing: '1.5px', borderBottom: `2px solid rgba(255,255,255,0.3)`, paddingBottom: '8px', marginBottom: '15px' }}>Skills</h2>
        {data.skills.map(skill => (
          <div key={skill.id} style={{ marginBottom: '10px' }}>
            <div style={{ fontSize: '13px', marginBottom: '4px' }}>{skill.name || 'Skill'}</div>
            <SkillDots level={skill.level} color={theme.bg} />
          </div>
        ))}
      </div>
    </div>
    
    <div style={{ width: '65%', backgroundColor: theme.bg, padding: '40px' }}>
      {data.personal.summary && (
        <Section title="Profile" titleColor={theme.primary} borderColor={theme.secondary}>
          <p style={{ fontSize: '14px', lineHeight: 1.6 }}>{data.personal.summary}</p>
        </Section>
      )}

      <Section title="Experience" titleColor={theme.primary} borderColor={theme.secondary}>
        {data.experience.map(exp => (
          <div key={exp.id} className="resume-item">
            <div className="resume-item-header">
              <span className="resume-item-title">{exp.role || 'Job Title'}</span>
              <span style={{ fontSize: '12px', backgroundColor: theme.secondary, color: theme.bg, padding: '2px 8px', borderRadius: '999px' }}>{exp.duration}</span>
            </div>
            <div style={{ fontSize: '14px', color: theme.primary, marginBottom: '8px', fontWeight: 500 }}>{exp.company || 'Company'}</div>
            <p style={{ fontSize: '13px', lineHeight: 1.5 }}>{exp.description}</p>
          </div>
        ))}
      </Section>

      <Section title="Education" titleColor={theme.primary} borderColor={theme.secondary}>
        {data.education.map(edu => (
          <div key={edu.id} className="resume-item" style={{ marginBottom: '15px' }}>
            <div className="resume-item-header">
              <span className="resume-item-title">{edu.degree || 'Degree'}</span>
              <span style={{ fontSize: '12px', backgroundColor: theme.secondary, color: theme.bg, padding: '2px 8px', borderRadius: '999px' }}>{edu.duration}</span>
            </div>
            <div style={{ fontSize: '14px', color: theme.primary, fontWeight: 500 }}>{edu.school || 'School'}</div>
          </div>
        ))}
      </Section>

      {data.customSections.map(sec => (
        <Section key={sec.id} title={sec.title || 'Custom Section'} titleColor={theme.primary} borderColor={theme.secondary}>
          {sec.items.map(item => (
            <div key={item.id} className="resume-item">
               <div style={{ fontSize: '14px', fontWeight: 600, color: theme.text, marginBottom: '4px' }}>{item.title}</div>
               <p style={{ fontSize: '13px', lineHeight: 1.5 }}>{item.description}</p>
            </div>
          ))}
        </Section>
      ))}
    </div>
  </div>
);

// 3. Minimal Layout (Whitespace heavy)
export const MinimalLayout = ({ data, theme }) => (
  <div style={{ padding: '60px', fontFamily: theme.font, color: theme.text, backgroundColor: theme.bg }}>
    <div style={{ marginBottom: '40px' }}>
      <h1 style={{ fontSize: '36px', fontWeight: 300, color: theme.primary, marginBottom: '5px' }}>{data.personal.name || 'Your Name'}</h1>
      <p style={{ fontSize: '13px', color: theme.secondary, letterSpacing: '1px' }}>
        {data.personal.email} &nbsp; | &nbsp; {data.personal.phone}
      </p>
    </div>

    {data.personal.summary && (
      <div style={{ marginBottom: '40px' }}>
        <p style={{ fontSize: '15px', lineHeight: 1.7, fontWeight: 300 }}>{data.personal.summary}</p>
      </div>
    )}

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '30px', marginBottom: '30px' }}>
      <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px', color: theme.primary, paddingTop: '5px' }}>Experience</div>
      <div>
        {data.experience.map(exp => (
          <div key={exp.id} style={{ marginBottom: '25px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span style={{ fontWeight: 600, fontSize: '15px' }}>{exp.role || 'Job Title'}</span>
              <span style={{ fontSize: '13px', color: theme.secondary }}>{exp.duration}</span>
            </div>
            <div style={{ fontSize: '14px', marginBottom: '10px', fontStyle: 'italic' }}>{exp.company || 'Company'}</div>
            <p style={{ fontSize: '13.5px', lineHeight: 1.6, fontWeight: 300 }}>{exp.description}</p>
          </div>
        ))}
      </div>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '30px', marginBottom: '30px' }}>
      <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px', color: theme.primary, paddingTop: '5px' }}>Education</div>
      <div>
        {data.education.map(edu => (
          <div key={edu.id} style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span style={{ fontWeight: 600, fontSize: '15px' }}>{edu.degree || 'Degree'}</span>
              <span style={{ fontSize: '13px', color: theme.secondary }}>{edu.duration}</span>
            </div>
            <div style={{ fontSize: '14px', fontStyle: 'italic' }}>{edu.school || 'School'}</div>
          </div>
        ))}
      </div>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '30px', marginBottom: '30px' }}>
      <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px', color: theme.primary, paddingTop: '5px' }}>Skills</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
        {data.skills.map(skill => (
          <div key={skill.id} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '14px', width: '100px' }}>{skill.name || 'Skill'}</span>
            <SkillDots level={skill.level} color={theme.primary} />
          </div>
        ))}
      </div>
    </div>

    {data.customSections.map(sec => (
      <div key={sec.id} style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '30px', marginBottom: '30px' }}>
        <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px', color: theme.primary, paddingTop: '5px' }}>{sec.title || 'Section'}</div>
        <div>
          {sec.items.map(item => (
            <div key={item.id} style={{ marginBottom: '20px' }}>
              <div style={{ fontWeight: 600, fontSize: '15px', marginBottom: '5px' }}>{item.title}</div>
              <p style={{ fontSize: '13.5px', lineHeight: 1.6, fontWeight: 300 }}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

// 4. Split Layout (Two equal columns)
export const SplitLayout = ({ data, theme }) => (
  <div style={{ fontFamily: theme.font, color: theme.text, backgroundColor: theme.bg, minHeight: '297mm' }}>
    <div style={{ padding: '40px', backgroundColor: theme.primary, color: theme.bg, textAlign: 'center' }}>
      <h1 style={{ fontSize: '32px', marginBottom: '10px' }}>{data.personal.name || 'Your Name'}</h1>
      <p style={{ fontSize: '14px', opacity: 0.9 }}>{data.personal.summary}</p>
    </div>
    
    <div style={{ display: 'flex', padding: '30px' }}>
      <div style={{ flex: 1, paddingRight: '20px', borderRight: `1px solid ${theme.border}` }}>
        <h2 style={{ fontSize: '16px', color: theme.primary, textTransform: 'uppercase', marginBottom: '20px' }}>Experience</h2>
        {data.experience.map(exp => (
          <div key={exp.id} style={{ marginBottom: '20px' }}>
            <div style={{ fontWeight: 600, fontSize: '14px' }}>{exp.role || 'Job Title'}</div>
            <div style={{ fontSize: '13px', color: theme.secondary, margin: '2px 0' }}>{exp.company} | {exp.duration}</div>
            <p style={{ fontSize: '12.5px', marginTop: '5px' }}>{exp.description}</p>
          </div>
        ))}

        {data.customSections.map(sec => (
          <div key={sec.id} style={{ marginTop: '30px' }}>
            <h2 style={{ fontSize: '16px', color: theme.primary, textTransform: 'uppercase', marginBottom: '20px' }}>{sec.title}</h2>
            {sec.items.map(item => (
              <div key={item.id} style={{ marginBottom: '15px' }}>
                <div style={{ fontWeight: 600, fontSize: '14px' }}>{item.title}</div>
                <p style={{ fontSize: '12.5px', marginTop: '4px' }}>{item.description}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
      
      <div style={{ flex: 1, paddingLeft: '20px' }}>
        <div style={{ marginBottom: '30px' }}>
          <h2 style={{ fontSize: '16px', color: theme.primary, textTransform: 'uppercase', marginBottom: '20px' }}>Contact</h2>
          <p style={{ fontSize: '13px', marginBottom: '5px' }}>{data.personal.email}</p>
          <p style={{ fontSize: '13px' }}>{data.personal.phone}</p>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <h2 style={{ fontSize: '16px', color: theme.primary, textTransform: 'uppercase', marginBottom: '20px' }}>Education</h2>
          {data.education.map(edu => (
            <div key={edu.id} style={{ marginBottom: '15px' }}>
              <div style={{ fontWeight: 600, fontSize: '14px' }}>{edu.degree || 'Degree'}</div>
              <div style={{ fontSize: '13px', color: theme.secondary }}>{edu.school}</div>
              <div style={{ fontSize: '12px', opacity: 0.8 }}>{edu.duration}</div>
            </div>
          ))}
        </div>

        <div>
          <h2 style={{ fontSize: '16px', color: theme.primary, textTransform: 'uppercase', marginBottom: '20px' }}>Skills</h2>
          {data.skills.map(skill => (
            <div key={skill.id} style={{ marginBottom: '10px' }}>
              <div style={{ fontSize: '13px', marginBottom: '4px' }}>{skill.name || 'Skill'}</div>
              <SkillDots level={skill.level} color={theme.primary} />
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// 5. Creative Layout (Premium, bold header block overlapping content)
export const CreativeLayout = ({ data, theme }) => (
  <div style={{ fontFamily: theme.font, color: theme.text, backgroundColor: theme.bg, minHeight: '297mm', position: 'relative' }}>
    <div style={{ height: '200px', backgroundColor: theme.primary, width: '100%', position: 'absolute', top: 0, left: 0 }}></div>
    
    <div style={{ position: 'relative', zIndex: 1, padding: '40px' }}>
      <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '36px', color: theme.primary, marginBottom: '5px' }}>{data.personal.name || 'Your Name'}</h1>
          <p style={{ fontSize: '14px', color: '#64748b' }}>{data.personal.summary}</p>
        </div>
        <div style={{ textAlign: 'right', minWidth: '200px' }}>
          <p style={{ fontSize: '13px', fontWeight: 500 }}>{data.personal.email}</p>
          <p style={{ fontSize: '13px', fontWeight: 500, marginTop: '5px' }}>{data.personal.phone}</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        <div>
          <h2 style={{ fontSize: '18px', color: theme.primary, borderBottom: `2px solid ${theme.border}`, paddingBottom: '10px', marginBottom: '20px' }}>Experience</h2>
          {data.experience.map(exp => (
            <div key={exp.id} style={{ marginBottom: '25px', position: 'relative', paddingLeft: '20px', borderLeft: `2px solid ${theme.secondary}` }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: theme.primary, position: 'absolute', left: '-6px', top: '5px' }}></div>
              <div style={{ fontWeight: 700, fontSize: '15px' }}>{exp.role || 'Job Title'}</div>
              <div style={{ fontSize: '13px', color: theme.secondary, marginBottom: '8px' }}>{exp.company} • {exp.duration}</div>
              <p style={{ fontSize: '13.5px', lineHeight: 1.6 }}>{exp.description}</p>
            </div>
          ))}

          {data.customSections.map(sec => (
            <div key={sec.id} style={{ marginTop: '30px' }}>
              <h2 style={{ fontSize: '18px', color: theme.primary, borderBottom: `2px solid ${theme.border}`, paddingBottom: '10px', marginBottom: '20px' }}>{sec.title}</h2>
              {sec.items.map(item => (
                <div key={item.id} style={{ marginBottom: '20px' }}>
                  <div style={{ fontWeight: 700, fontSize: '15px' }}>{item.title}</div>
                  <p style={{ fontSize: '13.5px', lineHeight: 1.6, marginTop: '4px' }}>{item.description}</p>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div>
          <div style={{ backgroundColor: '#f8fafc', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
            <h2 style={{ fontSize: '16px', color: theme.primary, marginBottom: '15px' }}>Education</h2>
            {data.education.map(edu => (
              <div key={edu.id} style={{ marginBottom: '15px' }}>
                <div style={{ fontWeight: 600, fontSize: '14px' }}>{edu.degree || 'Degree'}</div>
                <div style={{ fontSize: '13px', color: theme.secondary }}>{edu.school}</div>
                <div style={{ fontSize: '12px' }}>{edu.duration}</div>
              </div>
            ))}
          </div>

          <div style={{ backgroundColor: '#f8fafc', padding: '20px', borderRadius: '8px' }}>
            <h2 style={{ fontSize: '16px', color: theme.primary, marginBottom: '15px' }}>Skills</h2>
            {data.skills.map(skill => (
              <div key={skill.id} style={{ marginBottom: '15px' }}>
                <div style={{ fontSize: '13px', marginBottom: '5px', fontWeight: 500 }}>{skill.name || 'Skill'}</div>
                <SkillDots level={skill.level} color={theme.primary} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);
