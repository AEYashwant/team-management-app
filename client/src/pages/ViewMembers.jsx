import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function ViewMembers() {
  const [members, setMembers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/api/members')
      .then(res => setMembers(res.data))
      .catch(() => alert('Error fetching members'));
  }, []);

  return (
    <div className="page">
      <h2>All Team Members</h2>
      <div className="card-grid">
        {members.length === 0 && <p>No members found. Add some!</p>}
        {members.map(m => (
          <div className="card" key={m._id}>
            <img
              src={m.image ? `http://localhost:5000/uploads/${m.image}` : 'https://via.placeholder.com/100'}
              alt={m.name}
            />
            <h3>{m.name}</h3>
            <p>{m.role}</p>
            <button className="btn secondary" onClick={() => navigate(`/members/${m._id}`)}>
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
