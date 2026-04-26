import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function HomePage() {
  const [memberCount, setMemberCount] = useState(null);

  useEffect(() => {
    axios
      .get('/api/members')
      .then((res) => setMemberCount(res.data.count))
      .catch(() => setMemberCount(0));
  }, []);

  return (
    <main className="container">
      {/* Hero */}
      <section className="page-header fade-up" style={{ paddingTop: 72 }}>
        <div
          style={{
            display: 'inline-block',
            padding: '4px 14px',
            background: 'rgba(0,212,255,0.08)',
            border: '1px solid rgba(0,212,255,0.2)',
            borderRadius: 20,
            fontSize: '0.72rem',
            letterSpacing: '2px',
            color: 'var(--accent)',
            marginBottom: 20,
            textTransform: 'uppercase',
          }}
        >
          21CSS301T — Full Stack Development
        </div>

        <h1
          className="page-title cursor"
          style={{ fontSize: '3rem', maxWidth: 640 }}
        >
          Welcome to <span>Repo Rangers</span>
        </h1>

        <p
          style={{
            color: 'var(--text-dim)',
            marginTop: 16,
            fontSize: '0.92rem',
            maxWidth: 480,
            lineHeight: 1.7,
          }}
        >
          Student Team Management Application — built with React, Node.js, Express & MongoDB.
          Track your team members, their roles, and contact information in one place.
        </p>

        {/* CTA buttons */}
        <div style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap' }}>
          <Link to="/add" className="btn btn-primary fade-up fade-up-delay-1">
            ＋ Add Member
          </Link>
          <Link to="/members" className="btn btn-outline fade-up fade-up-delay-2">
            → View Members
          </Link>
        </div>
      </section>

      {/* Stats strip */}
      <div className="stat-strip fade-up fade-up-delay-2">
        <div className="stat-item">
          <div className="stat-item__val">
            {memberCount === null ? '—' : memberCount}
          </div>
          <div className="stat-item__label">Team Members</div>
        </div>
        <div className="stat-item">
          <div className="stat-item__val">1</div>
          <div className="stat-item__label">Active Team</div>
        </div>
        <div className="stat-item">
          <div className="stat-item__val">3</div>
          <div className="stat-item__label">Tech Stack</div>
        </div>
      </div>

      <div className="divider fade-up fade-up-delay-3" />

      {/* Tech Stack */}
      <section className="fade-up fade-up-delay-3" style={{ paddingBottom: 60 }}>
        <p
          style={{
            fontSize: '0.65rem',
            letterSpacing: '2px',
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            marginBottom: 16,
          }}
        >
          Tech Stack
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {[
            { label: 'React.js', icon: '⚛️', badge: 'badge-cyan' },
            { label: 'Node.js', icon: '🟢', badge: 'badge-green' },
            { label: 'Express', icon: '🚂', badge: 'badge-green' },
            { label: 'MongoDB', icon: '🍃', badge: 'badge-green' },
            { label: 'Axios', icon: '📡', badge: 'badge-purple' },
            { label: 'Multer', icon: '📷', badge: 'badge-purple' },
          ].map((t) => (
            <span key={t.label} className={`badge ${t.badge}`}>
              {t.icon} {t.label}
            </span>
          ))}
        </div>

        {/* About card */}
        <div
          className="card"
          style={{
            padding: '24px',
            marginTop: 28,
            background: 'var(--bg2)',
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-head)',
              fontSize: '1rem',
              marginBottom: 10,
              color: 'var(--accent)',
            }}
          >
            About This App
          </h3>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-dim)', lineHeight: 1.75 }}>
            This application lets you manage your student team by adding members with their
            profile photos, roles, and contact info. All data is persisted in MongoDB and
            served via a RESTful Express API. The frontend uses React Router for navigation
            and Axios for API communication.
          </p>
        </div>
      </section>
    </main>
  );
}
