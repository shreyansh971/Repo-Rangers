import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_BASE = 'http://localhost:5000';

export default function MemberDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => {
    axios
      .get(`/api/members/${id}`)
      .then((res) => { setMember(res.data.data); setLoading(false); })
      .catch(() => { setError('Member not found.'); setLoading(false); });
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(`Remove ${member.name} from the team?`)) return;
    try {
      await axios.delete(`/api/members/${id}`);
      navigate('/members');
    } catch {
      alert('Failed to delete member.');
    }
  };

  if (loading) return <div className="container"><div className="spinner" /></div>;
  if (error)   return <div className="container"><div className="alert alert-error" style={{ marginTop: 40 }}>{error}</div></div>;

  const joinedDate = new Date(member.createdAt).toLocaleDateString('en-IN', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <main className="container">
      <Link to="/members" className="detail-back fade-up">
        ← Back to Team
      </Link>

      <div className="detail-wrapper fade-up fade-up-delay-1">
        {/* Sidebar */}
        <div className="detail-sidebar">
          {member.image ? (
            <img
              src={`${API_BASE}/uploads/${member.image}`}
              alt={member.name}
              className="detail-avatar"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          ) : (
            <div className="detail-avatar-placeholder">👤</div>
          )}

          {/* Quick info */}
          <div className="detail-info-card">
            <div className="detail-info-title">Quick Info</div>
            <div className="detail-field">
              <span className="detail-field__label">Role</span>
              <span className="detail-field__value" style={{ color: 'var(--accent)' }}>
                {member.role}
              </span>
            </div>
            <div className="detail-field">
              <span className="detail-field__label">Joined</span>
              <span className="detail-field__value">{joinedDate}</span>
            </div>
            {member.github && (
              <div className="detail-field">
                <span className="detail-field__label">GitHub</span>
                <a
                  href={`https://github.com/${member.github}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{ fontSize: '0.9rem' }}
                >
                  @{member.github}
                </a>
              </div>
            )}
          </div>

          {/* Actions */}
          <button className="btn btn-danger" style={{ width: '100%', justifyContent: 'center' }} onClick={handleDelete}>
            🗑 Remove Member
          </button>
        </div>

        {/* Main */}
        <div className="detail-main">
          <div>
            <span className="badge badge-cyan" style={{ marginBottom: 10, display: 'inline-block' }}>
              Team Member
            </span>
            <h1 className="detail-name">{member.name}</h1>
          </div>

          {/* Contact info */}
          <div className="detail-info-card">
            <div className="detail-info-title">Contact Information</div>
            <div className="detail-field">
              <span className="detail-field__label">Email</span>
              <a href={`mailto:${member.email}`} className="detail-field__value">
                {member.email}
              </a>
            </div>
            {member.phone && (
              <div className="detail-field">
                <span className="detail-field__label">Phone</span>
                <a href={`tel:${member.phone}`} className="detail-field__value">
                  {member.phone}
                </a>
              </div>
            )}
          </div>

          {/* Bio */}
          {member.bio && (
            <div className="detail-info-card">
              <div className="detail-info-title">About</div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)', lineHeight: 1.75 }}>
                {member.bio}
              </p>
            </div>
          )}

          {/* Member ID */}
          <div
            className="detail-info-card"
            style={{ background: 'rgba(0,212,255,0.03)', borderColor: 'rgba(0,212,255,0.12)' }}
          >
            <div className="detail-info-title">System Info</div>
            <div className="detail-field">
              <span className="detail-field__label">Member ID</span>
              <code style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.5px' }}>
                {member._id}
              </code>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
