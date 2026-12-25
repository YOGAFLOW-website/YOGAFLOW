import React, { useCallback, useEffect, useState } from 'react';
import yogaflowIcon from '../assets/yogaflow-icon.png';

const STORAGE_KEY = 'yogaflow_admin_passcode';

function formatTimestamp(isoString) {
  try {
    return new Date(isoString).toLocaleString();
  } catch {
    return isoString;
  }
}

export default function AdminPage({ onNavigateHome }) {
  const [passcode, setPasscode] = useState(
    () => window.sessionStorage.getItem(STORAGE_KEY) || ''
  );
  const [inputPasscode, setInputPasscode] = useState('');
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadRegistrations = useCallback(async (token) => {
    if (!token) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/registrations', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (res.status === 401) {
          window.sessionStorage.removeItem(STORAGE_KEY);
          setPasscode('');
        }
        throw new Error(data.error || 'Unable to load registrations.');
      }
      window.sessionStorage.setItem(STORAGE_KEY, token);
      setPasscode(token);
      setRegistrations(data.registrations || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load registrations.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!passcode) return undefined;
    let cancelled = false;
    fetch('/api/admin/registrations', {
      headers: { Authorization: `Bearer ${passcode}` },
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) {
          if (res.status === 401 && !cancelled) {
            window.sessionStorage.removeItem(STORAGE_KEY);
            setPasscode('');
          }
          throw new Error(data.error || 'Unable to load registrations.');
        }
        if (!cancelled) {
          setRegistrations(data.registrations || []);
          setError('');
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load registrations.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [passcode]);

  const handleLogin = (e) => {
    e.preventDefault();
    const trimmed = inputPasscode.trim();
    if (!trimmed) return;
    loadRegistrations(trimmed);
  };

  const handleDownloadCsv = async () => {
    if (!passcode) return;
    setError('');
    try {
      const res = await fetch('/api/admin/registrations.csv', {
        headers: { Authorization: `Bearer ${passcode}` },
      });
      if (!res.ok) {
        throw new Error('Failed to export CSV.');
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'yogaflow-early-access.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export CSV.');
    }
  };

  const handleDelete = async (id) => {
    if (!passcode) return;
    setError('');
    try {
      const res = await fetch(`/api/admin/registrations/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${passcode}` },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Unable to delete entry.');
      }
      setRegistrations((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to delete entry.');
    }
  };

  const handleSignOut = () => {
    window.sessionStorage.removeItem(STORAGE_KEY);
    setPasscode('');
    setInputPasscode('');
    setRegistrations([]);
    setError('');
  };

  return (
    <div className="admin-page">
      <div className="site-container admin-page__wrap">
        <header className="admin-page__topbar">
          <button
            type="button"
            className="admin-page__brand"
            onClick={onNavigateHome}
          >
            <img src={yogaflowIcon} alt="" className="admin-page__logo" />
            <span>YOGA Flow · Early Access Database</span>
          </button>
          <button
            type="button"
            className="admin-page__back-btn"
            onClick={onNavigateHome}
          >
            ← Back to Website
          </button>
        </header>

        {!passcode ? (
          <div className="admin-card admin-card--auth">
            <h1 className="admin-card__title">Early Access Database</h1>
            <p className="admin-card__sub">
              Enter your admin passcode to view and export everyone who registered
              for Early Access.
            </p>
            <form className="modal-form" onSubmit={handleLogin}>
              <input
                type="password"
                required
                value={inputPasscode}
                onChange={(e) => setInputPasscode(e.target.value)}
                placeholder="Enter admin passcode"
                className="modal-input"
              />
              {error && (
                <div className="modal-error" role="alert">
                  {error}
                </div>
              )}
              <button
                type="submit"
                className="plum-pill-btn modal-submit"
                disabled={loading}
              >
                {loading ? 'Unlocking...' : 'View Registrations'}
              </button>
            </form>
          </div>
        ) : (
          <div className="admin-card">
            <div className="admin-card__head">
              <div>
                <h1 className="admin-card__title">Early Access Registrations</h1>
                <p className="admin-card__sub">
                  Total stored: <strong>{registrations.length}</strong>
                </p>
              </div>
              <div className="admin-actions">
                <button
                  type="button"
                  className="admin-btn admin-btn--secondary"
                  onClick={() => loadRegistrations(passcode)}
                  disabled={loading}
                >
                  {loading ? 'Refreshing...' : 'Refresh'}
                </button>
                <button
                  type="button"
                  className="admin-btn admin-btn--primary"
                  onClick={handleDownloadCsv}
                >
                  Download CSV
                </button>
                <button
                  type="button"
                  className="admin-btn admin-btn--ghost"
                  onClick={handleSignOut}
                >
                  Lock
                </button>
              </div>
            </div>

            {error && (
              <div className="modal-error" role="alert" style={{ marginBottom: 16 }}>
                {error}
              </div>
            )}

            {registrations.length === 0 ? (
              <div className="admin-empty">
                No registrations yet. When someone submits any Join Early Access
                form on yogaflow.in, it will appear here immediately.
              </div>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Date</th>
                      <th>Section</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {registrations.map((row) => (
                      <tr key={row.id}>
                        <td>{row.id}</td>
                        <td>{formatTimestamp(row.submitted_at)}</td>
                        <td>{row.interest}</td>
                        <td>{row.name}</td>
                        <td>
                          <a href={`mailto:${row.email}`}>{row.email}</a>
                        </td>
                        <td>
                          <a href={`tel:${row.phone}`}>{row.phone}</a>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="admin-delete-btn"
                            onClick={() => handleDelete(row.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
