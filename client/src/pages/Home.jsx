import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="page home-page">
      <div className="hero">
        <h1>🚀 Team Alpha</h1>
        <p>Welcome to the Student Team Members Management System</p>
        <div className="btn-group">
          <button onClick={() => navigate('/add')} className="btn primary">➕ Add Member</button>
          <button onClick={() => navigate('/members')} className="btn secondary">👥 View Members</button>
        </div>
      </div>
    </div>
  );
}
