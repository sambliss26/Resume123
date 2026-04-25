import React from 'react';
import { generatePDF } from '../utils/pdfGenerator';
import { Download, Lock } from 'lucide-react';
import { ClassicLayout, SidebarLayout, MinimalLayout, SplitLayout, CreativeLayout } from './templates/BaseLayouts';

// Themes mapping to generate the 15 variations
const themes = {
  // Standard (10)
  'standard-1': { layout: ClassicLayout, primary: '#1e3a8a', secondary: '#3b82f6', bg: '#ffffff', text: '#0f172a', border: '#e2e8f0', font: "'Inter', sans-serif" },
  'standard-2': { layout: MinimalLayout, primary: '#000000', secondary: '#64748b', bg: '#ffffff', text: '#1e293b', border: '#e2e8f0', font: "'Inter', sans-serif" },
  'standard-3': { layout: SidebarLayout, primary: '#14532d', secondary: '#22c55e', bg: '#ffffff', text: '#0f172a', border: '#e2e8f0', font: "'Inter', sans-serif" },
  'standard-4': { layout: SplitLayout, primary: '#334155', secondary: '#64748b', bg: '#ffffff', text: '#0f172a', border: '#cbd5e1', font: "'Outfit', sans-serif" },
  'standard-5': { layout: ClassicLayout, primary: '#0284c7', secondary: '#38bdf8', bg: '#f8fafc', text: '#0f172a', border: '#e2e8f0', font: "'Inter', sans-serif" },
  'standard-6': { layout: SidebarLayout, primary: '#991b1b', secondary: '#ef4444', bg: '#ffffff', text: '#0f172a', border: '#e2e8f0', font: "'Outfit', sans-serif" },
  'standard-7': { layout: SplitLayout, primary: '#0f766e', secondary: '#14b8a6', bg: '#ffffff', text: '#1e293b', border: '#e2e8f0', font: "'Inter', sans-serif" },
  'standard-8': { layout: MinimalLayout, primary: '#475569', secondary: '#94a3b8', bg: '#ffffff', text: '#334155', border: '#e2e8f0', font: "'Georgia', serif" },
  'standard-9': { layout: ClassicLayout, primary: '#6b21a8', secondary: '#a855f7', bg: '#ffffff', text: '#0f172a', border: '#e2e8f0', font: "'Outfit', sans-serif" },
  'standard-10': { layout: SplitLayout, primary: '#c2410c', secondary: '#f97316', bg: '#fff7ed', text: '#431407', border: '#fed7aa', font: "'Inter', sans-serif" },

  // Premium (5)
  'premium-1': { layout: CreativeLayout, primary: '#b45309', secondary: '#fbbf24', bg: '#ffffff', text: '#1c1917', border: '#fef3c7', font: "'Outfit', sans-serif" },
  'premium-2': { layout: CreativeLayout, primary: '#0f172a', secondary: '#3b82f6', bg: '#f8fafc', text: '#0f172a', border: '#e2e8f0', font: "'Inter', sans-serif" },
  'premium-3': { layout: SplitLayout, primary: '#374151', secondary: '#9ca3af', bg: '#f9fafb', text: '#111827', border: '#d1d5db', font: "'Outfit', sans-serif" },
  'premium-4': { layout: SidebarLayout, primary: '#1d4ed8', secondary: '#60a5fa', bg: '#eff6ff', text: '#1e3a8a', border: '#bfdbfe', font: "'Inter', sans-serif" },
  'premium-5': { layout: MinimalLayout, primary: '#171717', secondary: '#525252', bg: '#fafafa', text: '#262626', border: '#e5e5e5', font: "'Inter', sans-serif" },
};

const ResumePreview = ({ data, template, session, openAuthModal }) => {
  const handleDownload = () => {
    if (!session) {
      openAuthModal();
      return;
    }
    generatePDF('resume-preview-container', `${data.personal.name || 'resume'}.pdf`, session);
  };

  const currentTheme = themes[template] || themes['standard-1'];
  const LayoutComponent = currentTheme.layout;

  return (
    <div className="preview-container">
      <div className="preview-header">
        <h2>Live Preview</h2>
        <button className="btn-primary" onClick={handleDownload}>
          {!session ? <><Lock size={18} /> Sign In to Download</> : <><Download size={18} /> Generate PDF</>}
        </button>
      </div>
      
      <div className="preview-scroll-area">
        <div id="resume-preview-container" className="resume-paper">
          <LayoutComponent data={data} theme={currentTheme} />
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;
