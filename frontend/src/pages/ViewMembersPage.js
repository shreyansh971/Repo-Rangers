import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API_BASE = 'http://localhost:5000';

export default function ViewMembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');
  const [search, setSearch]   = useState('');

  const fetchMembers = () => {
    setLoading(true);
    axios
      .get('/api/members')
      .then((res) => { setMembers(res.data.data); setLoading(false); })
      .catch(() => { setError('Could not load members.'); setLoading(false); });
  };

  useEffect(() => { fetchMembers(); }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Remove ${name} from the team?`)) return;
    try {
      await axios.delete(`/api/members/${id}`);
      setMembers((prev) => prev.filter((m) => m._id !== id));
    } catch {
      alert('Failed to delete member.');
    }
  };

  const filtered = members.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="container">
      <div className="page-header fade-up">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 className="page-title">
              The <span>Team</span>
            </h1>
            <p className="page-subtitle">{members.length} member{members.length !== 1 ? 's' : ''} registered</p>
          </div>
          <Link to="/add" className="btn btn-primary fade-up fade-up-delay-1">
            ＋ Add Member
          </Link>
        </div>

        {/* Search */}
        <input
          className="form-input fade-up fade-up-delay-2"
          style={{ maxWidth: 340, marginTop: 20 }}
          placeholder="🔍  Search by name or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <div className="spinner" />}

      {error && <div className="alert alert-error">{error}</div>}

      {!loading && !error && filtered.length === 0 && (
        <div className="empty-state">
          <div className="empty-state__icon">👥</div>
          <div className="empty-state__title">
            {search ? 'No members match your search.' : 'No team members yet.'}
          </div>
          {!search && (
            <Link to="/add" className="btn btn-outline" style={{ marginTop: 16 }}>
              Add the first member
            </Link>
          )}
        </div>
      )}

      <div className="members-grid fade-up fade-up-delay-2">
        {filtered.map((member) => (
          <div key={member._id} className="card member-card" style={{ cursor: 'default' }}>
            {member.image ? (
              <img
                src={`${API_BASE}/uploads/${member.image}`}
                alt={member.name}
                className="member-card__avatar"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            ) : (
              <div className="member-card__avatar-placeholder">👤</div>
            )}
            <div className="member-card__name">{member.name}</div>
            <div className="member-card__role">{member.role}</div>
            <div className="member-card__email">{member.email}</div>

            <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
              <Link
                to={`/members/${member._id}`}
                className="btn btn-outline"
                style={{ flex: 1, justifyContent: 'center', fontSize: '0.75rem', padding: '8px' }}
              >
                View Details →
              </Link>
              <button
                className="btn btn-danger"
                onClick={() => handleDelete(member._id, member.name)}
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
