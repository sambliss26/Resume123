import React, { useState, useEffect } from 'react';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import AuthModal from './components/AuthModal';
import { supabase } from './lib/supabaseClient';
import { FileText, LayoutTemplate, LogOut, CloudUpload } from 'lucide-react';
import './index.css';

function App() {
  const [template, setTemplate] = useState('standard-1');
  const [session, setSession] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  const defaultData = {
    personal: {
      name: '',
      email: '',
      phone: '',
      summary: ''
    },
    experience: [
      { id: Date.now() + 1, company: '', role: '', duration: '', description: '' }
    ],
    education: [
      { id: Date.now() + 2, school: '', degree: '', duration: '' }
    ],
    skills: [
      { id: Date.now() + 3, name: '', level: 3 }
    ],
    customSections: []
  };

  const [resumeData, setResumeData] = useState(defaultData);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) loadResumeData(session.user.id);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) loadResumeData(session.user.id);
    });

    return () => subscription.unsubscribe();
  }, []);

  const loadResumeData = async (userId) => {
    const { data, error } = await supabase
      .from('resumes')
      .select('form_data')
      .eq('user_id', userId)
      .single();
    
    if (data && data.form_data) {
      setResumeData(data.form_data);
    }
  };

  const handleSaveToCloud = async () => {
    if (!session) {
      setIsAuthModalOpen(true);
      return;
    }
    
    setIsSaving(true);
    const { data, error } = await supabase
      .from('resumes')
      .upsert({ 
        user_id: session.user.id, 
        form_data: resumeData,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' });
      
    setIsSaving(false);
    if (error) {
      alert('Failed to save: ' + error.message);
    } else {
      alert('Resume saved to cloud successfully!');
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setResumeData(defaultData); // Clear data on sign out
  };

  const templates = [
    { id: 'standard-1', name: 'Classic Navy', type: 'standard' },
    { id: 'standard-2', name: 'Minimalist Mono', type: 'standard' },
    { id: 'standard-3', name: 'Modern Forest', type: 'standard' },
    { id: 'standard-4', name: 'Split Slate', type: 'standard' },
    { id: 'standard-5', name: 'Corporate Blue', type: 'standard' },
    { id: 'standard-6', name: 'Bold Crimson', type: 'standard' },
    { id: 'standard-7', name: 'Clean Teal', type: 'standard' },
    { id: 'standard-8', name: 'Elegant Serif', type: 'standard' },
    { id: 'standard-9', name: 'Tech Purple', type: 'standard' },
    { id: 'standard-10', name: 'Creative Orange', type: 'standard' },
    { id: 'premium-1', name: 'Executive Gold', type: 'premium' },
    { id: 'premium-2', name: 'Diamond Edge', type: 'premium' },
    { id: 'premium-3', name: 'Platinum Split', type: 'premium' },
    { id: 'premium-4', name: 'Sapphire Modern', type: 'premium' },
    { id: 'premium-5', name: 'Onyx Professional', type: 'premium' }
  ];

  return (
    <div className="app-layout">
      <header className="app-header">
        <div className="logo">
          <FileText size={28} className="logo-icon" />
          <h1>Blissa Resume builder</h1>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div className="template-selector-wrapper">
            <LayoutTemplate size={20} className="icon-blue" />
            <span className="selector-label">Template:</span>
            <select 
              value={template} 
              onChange={(e) => setTemplate(e.target.value)}
              className="template-select"
            >
              <optgroup label="Standard Templates (10)">
                {templates.filter(t => t.type === 'standard').map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </optgroup>
              <optgroup label="Premium Templates (5)">
                {templates.filter(t => t.type === 'premium').map(t => (
                  <option key={t.id} value={t.id}>⭐ {t.name}</option>
                ))}
              </optgroup>
            </select>
          </div>
          
          <button className="btn-secondary" onClick={handleSaveToCloud} disabled={isSaving} style={{ padding: '0.4rem 0.8rem', width: 'auto' }}>
            <CloudUpload size={16} /> {isSaving ? 'Saving...' : 'Save to Cloud'}
          </button>

          {session ? (
            <button className="btn-secondary" onClick={handleSignOut} style={{ padding: '0.4rem 0.8rem', width: 'auto', borderStyle: 'solid' }}>
              <LogOut size={16} /> Sign Out
            </button>
          ) : (
            <button className="btn-ghost" onClick={() => setIsAuthModalOpen(true)}>
              Sign In
            </button>
          )}
        </div>
      </header>
      
      <main className="app-content">
        <div className="panel left-panel">
          <ResumeForm data={resumeData} setData={setResumeData} />
        </div>
        
        <div className="panel right-panel">
          <ResumePreview 
            data={resumeData} 
            template={template} 
            session={session} 
            openAuthModal={() => setIsAuthModalOpen(true)} 
          />
        </div>
      </main>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
}

export default App;
