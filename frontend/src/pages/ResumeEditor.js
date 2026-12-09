import { useEffect, useState, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import ResumePreview from '../components/ResumePreview';
import AtsPanel from '../components/AtsPanel';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const defaultResume = {
  title: '',
  personalInfo: { fullName: '', email: '', phone: '', address: '', linkedin: '', github: '', portfolio: '' },
  education: [],
  skills: [],
  projects: [],
  experience: [],
  certifications: [],
};

export default function ResumeEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resume, setResume] = useState(defaultResume);
  const [saveStatus, setSaveStatus] = useState('');
  const [atsResult, setAtsResult] = useState(null);
  const [activeTab, setActiveTab] = useState('personal');
  const [skillInput, setSkillInput] = useState('');
  const timerRef = useRef(null);
  const previewRef = useRef(null);
  const isNew = !id || id === 'new';

  useEffect(() => {
    if (!isNew) {
      api.get(`/resumes/${id}`).then(r => setResume(r.data));
    }
  }, [id, isNew]);

  const autoSave = useCallback((data) => {
    clearTimeout(timerRef.current);
    setSaveStatus('Saving...');
    timerRef.current = setTimeout(async () => {
      try {
        if (isNew) {
          const res = await api.post('/resumes', data);
          navigate(`/resume/${res.data.id}`, { replace: true });
        } else {
          await api.put(`/resumes/${id}`, data);
        }
        setSaveStatus('✓ Saved');
        setTimeout(() => setSaveStatus(''), 2000);
      } catch {
        setSaveStatus('Save failed');
      }
    }, 3000);
  }, [id, isNew, navigate]);

  const update = (field, value) => {
    const updated = { ...resume, [field]: value };
    setResume(updated);
    autoSave(updated);
  };

  const updatePersonal = (key, value) => {
    const updated = { ...resume, personalInfo: { ...resume.personalInfo, [key]: value } };
    setResume(updated);
    autoSave(updated);
  };

  const addItem = (field) => {
    const templates = {
      education: { institution: '', degree: '', branch: '', cgpa: '', startYear: '', endYear: '' },
      projects: { name: '', technologies: '', description: '', githubLink: '' },
      experience: { company: '', role: '', duration: '', description: '' },
      certifications: { name: '', provider: '', year: '' },
    };
    update(field, [...(resume[field] || []), templates[field]]);
  };

  const updateItem = (field, index, key, value) => {
    const arr = [...resume[field]];
    arr[index] = { ...arr[index], [key]: value };
    update(field, arr);
  };

  const removeItem = (field, index) => {
    update(field, resume[field].filter((_, i) => i !== index));
  };

  const addSkill = () => {
    if (skillInput.trim()) {
      update('skills', [...(resume.skills || []), skillInput.trim()]);
      setSkillInput('');
    }
  };

  const analyzeAts = async () => {
    if (isNew) return;
    const { data } = await api.post(`/resumes/${id}/ats-score`);
    setAtsResult(data);
  };

  const downloadPdf = async () => {
    const el = previewRef.current;
    const canvas = await html2canvas(el, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`${resume.personalInfo?.fullName || 'resume'}.pdf`);
  };

  return (
    <div className="editor-layout">
      <div className="editor-sidebar">
        <div className="editor-header">
          <button onClick={() => navigate('/')} className="btn-outline">← Back</button>
          <input className="resume-title-input" value={resume.title}
            onChange={e => update('title', e.target.value)} placeholder="Resume Title" />
          <span className="save-status">{saveStatus}</span>
        </div>

        <div className="tabs">
          {['personal', 'education', 'skills', 'projects', 'experience', 'certifications'].map(t => (
            <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`}
              onClick={() => setActiveTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        <div className="form-section">
          {activeTab === 'personal' && (
            <div>
              {Object.keys(defaultResume.personalInfo).map(key => (
                <div key={key} className="form-group">
                  <label>{key.charAt(0).toUpperCase() + key.slice(1)}</label>
                  <input value={resume.personalInfo?.[key] || ''}
                    onChange={e => updatePersonal(key, e.target.value)}
                    placeholder={key} />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'skills' && (
            <div>
              <div className="skill-input-row">
                <input value={skillInput} onChange={e => setSkillInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && addSkill()}
                  placeholder="Add a skill and press Enter" />
                <button onClick={addSkill} className="btn-primary">Add</button>
              </div>
              <div className="skills-list">
                {(resume.skills || []).map((s, i) => (
                  <span key={i} className="skill-tag">
                    {s} <button onClick={() => update('skills', resume.skills.filter((_, idx) => idx !== i))}>×</button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {['education', 'projects', 'experience', 'certifications'].includes(activeTab) && (
            <div>
              {(resume[activeTab] || []).map((item, i) => (
                <div key={i} className="item-card">
                  {Object.keys(item).map(key => (
                    <div key={key} className="form-group">
                      <label>{key}</label>
                      {key === 'description' ? (
                        <textarea value={item[key]} rows={3}
                          onChange={e => updateItem(activeTab, i, key, e.target.value)} />
                      ) : (
                        <input value={item[key]}
                          onChange={e => updateItem(activeTab, i, key, e.target.value)} />
                      )}
                    </div>
                  ))}
                  <button onClick={() => removeItem(activeTab, i)} className="btn-danger btn-sm">Remove</button>
                </div>
              ))}
              <button onClick={() => addItem(activeTab)} className="btn-outline">+ Add {activeTab.slice(0, -1)}</button>
            </div>
          )}
        </div>

        <div className="editor-actions">
          <button onClick={analyzeAts} className="btn-primary" disabled={isNew}>Analyze ATS Score</button>
          <button onClick={downloadPdf} className="btn-success">Download PDF</button>
        </div>

        {atsResult && <AtsPanel result={atsResult} />}
      </div>

      <div className="editor-preview">
        <ResumePreview resume={resume} ref={previewRef} />
      </div>
    </div>
  );
}
