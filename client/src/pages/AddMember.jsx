import { useState } from 'react';
import axios from 'axios';

export default function AddMember() {
  const [form, setForm] = useState({ name: '', role: '', email: '', phone: '', bio: '' });
  const [image, setImage] = useState(null);
  const [msg, setMsg] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (!form.name || !form.role || !form.email) {
      setMsg('❌ Name, Role, and Email are required.');
      return;
    }
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    if (image) data.append('image', image);
    try {
      await axios.post('http://localhost:5000/api/members', data);
      setMsg('✅ Member added successfully!');
      setForm({ name: '', role: '', email: '', phone: '', bio: '' });
      setImage(null);
    } catch (err) {
      setMsg('❌ Error adding member.');
    }
  };

  return (
    <div className="page">
      <h2>Add New Member</h2>
      {msg && <p className="msg">{msg}</p>}
      <form className="form-card" onSubmit={handleSubmit}>
        <input name="name" placeholder="Full Name *" value={form.name} onChange={handleChange} />
        <input name="role" placeholder="Role *" value={form.role} onChange={handleChange} />
        <input name="email" placeholder="Email *" value={form.email} onChange={handleChange} />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
        <textarea name="bio" placeholder="Short Bio" value={form.bio} onChange={handleChange} />
        <label>Profile Photo:</label>
        <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} />
        <button type="submit" className="btn primary">Submit</button>
      </form>
    </div>
  );
}
