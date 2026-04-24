import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

export default function MemberDetails() {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/members/${id}`)
      .then(res => setMember(res.data))
      .catch(() => alert('Member not found'));
  }, [id]);

  if (!member) return <div className="page">Loading...</div>;

  return (
    <div className="page">
      <div className="detail-card">
        <img
          src={member.image ? `http://localhost:5000/uploads/${member.image}` : 'https://via.placeholder.com/150'}
          alt={member.name}
        />
        <h2>{member.name}</h2>
        <p><strong>Role:</strong> {member.role}</p>
        <p><strong>Email:</strong> {member.email}</p>
        {member.phone && <p><strong>Phone:</strong> {member.phone}</p>}
        {member.bio && <p><strong>Bio:</strong> {member.bio}</p>}
        <button className="btn secondary" onClick={() => navigate('/members')}>← Back</button>
      </div>
    </div>
  );
}
