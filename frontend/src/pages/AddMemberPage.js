import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const ROLES = [
  'Team Lead',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'UI/UX Designer',
  'DevOps Engineer',
  'Database Administrator',
  'QA Engineer',
  'Project Manager',
  'Other',
];

export default function AddMemberPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    role: '',
    email: '',
    phone: '',
    bio: '',
    github: '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const validate = () => {
    if (!form.name.trim())  return 'Name is required.';
    if (!form.role.trim())  return 'Role is required.';
    if (!form.email.trim()) return 'Email is required.';
    if (!/\S+@\S+\.\S+/.test(form.email)) return 'Enter a valid email.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');

    const validationError = validate();
    if (validationError) { setError(validationError); return; }

    setLoading(true);
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => data.append(k, v));
      if (imageFile) data.append('image', imageFile);

      await axios.post('/api/members', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setSuccess('Member added successfully! Redirecting...');
      setTimeout(() => navigate('/members'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add member.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">
      <div className="page-header fade-up">
        <h1 className="page-title">
          Add <span>New Member</span>
        </h1>
        <p className="page-subtitle">Fill in the details to register a team member.</p>
      </div>

      <div
        className="fade-up fade-up-delay-1"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 320px',
          gap: 28,
          paddingBottom: 60,
          alignItems: 'start',
        }}
      >
        {/* Form */}
        <div className="card" style={{ padding: '32px' }}>
          {error   && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 20px' }}>
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  className="form-input"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Arjun Kumar"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Role *</label>
                <select
                  className="form-input form-select"
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  style={{ cursor: 'pointer' }}
                >
                  <option value="">— Select role —</option>
                  {ROLES.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Email *</label>
                <input
                  className="form-input"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="arjun@email.com"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone</label>
                <input
                  className="form-input"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 9876543210"
                />
              </div>

              <div className="form-group">
                <label className="form-label">GitHub Username</label>
                <input
                  className="form-input"
                  name="github"
                  value={form.github}
                  onChange={handleChange}
                  placeholder="octocat"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Bio / About</label>
              <textarea
                className="form-textarea"
                name="bio"
                value={form.bio}
                onChange={handleChange}
                placeholder="A short intro about this team member..."
              />
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigate('/members')}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Saving...' : '✓ Save Member'}
              </button>
            </div>
          </form>
        </div>

        {/* Image upload panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ padding: '24px' }}>
            <p
              style={{
                fontSize: '0.65rem',
                letterSpacing: '2px',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                marginBottom: 14,
                fontWeight: 700,
              }}
            >
              Profile Photo
            </p>

            <div className="file-upload-box">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
              {imagePreview ? (
                <>
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="file-upload-preview"
                  />
                  <p className="file-upload-text">Click to change</p>
                </>
              ) : (
                <>
                  <div className="file-upload-icon">📷</div>
                  <p className="file-upload-text">
                    Click or drag to upload a professional photo
                  </p>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 6 }}>
                    JPG, PNG, WEBP · Max 5 MB
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Tips card */}
          <div
            className="card"
            style={{
              padding: '18px',
              background: 'rgba(0,212,255,0.03)',
              borderColor: 'rgba(0,212,255,0.15)',
            }}
          >
            <p
              style={{
                fontSize: '0.65rem',
                letterSpacing: '2px',
                color: 'var(--accent)',
                textTransform: 'uppercase',
                marginBottom: 10,
                fontWeight: 700,
              }}
            >
              Tips
            </p>
            <ul
              style={{
                fontSize: '0.77rem',
                color: 'var(--text-muted)',
                lineHeight: 2,
                paddingLeft: 16,
              }}
            >
              <li>Fields marked * are required</li>
              <li>Use a professional headshot</li>
              <li>Email must be unique</li>
              <li>GitHub username (no @)</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
