import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../AuthContext';

export default function Dashboard() {
  const [resumes, setResumes] = useState([]);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/resumes').then(r => setResumes(r.data));
  }, []);

  const createNew = async () => {
    const { data } = await api.post('/resumes', { title: 'Untitled Resume' });
    navigate(`/resume/${data.id}`);
  };

  const deleteResume = async (id) => {
    if (!window.confirm('Delete this resume?')) return;
    await api.delete(`/resumes/${id}`);
    setResumes(resumes.filter(r => r.id !== id));
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Smart Resume Builder</h1>
        <div className="header-right">
          <span>Welcome, {user.name}</span>
          <button onClick={logout} className="btn-outline">Logout</button>
        </div>
      </header>

      <div className="dashboard-body">
        <div className="dashboard-top">
          <h2>My Resumes</h2>
          <button onClick={createNew} className="btn-primary">+ New Resume</button>
        </div>

        {resumes.length === 0 ? (
          <div className="empty-state">
            <p>No resumes yet. Create your first resume!</p>
            <button onClick={createNew} className="btn-primary">Create Resume</button>
          </div>
        ) : (
          <div className="resume-grid">
            {resumes.map(r => (
              <div key={r.id} className="resume-card">
                <h3>{r.title || 'Untitled Resume'}</h3>
                <p>{r.personalInfo?.fullName || 'No name set'}</p>
                {r.atsScore > 0 && <span className="ats-badge">ATS: {r.atsScore}/100</span>}
                <p className="resume-date">
                  {r.updatedAt ? new Date(r.updatedAt).toLocaleDateString() : ''}
                </p>
                <div className="card-actions">
                  <button onClick={() => navigate(`/resume/${r.id}`)} className="btn-primary">Edit</button>
                  <button onClick={() => deleteResume(r.id)} className="btn-danger">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
