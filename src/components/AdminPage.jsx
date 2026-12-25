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
  const [doubts, setDoubts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadData = useCallback(async (token) => {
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
        throw new Error(data.error || 'Unable to load records.');
      }
      window.sessionStorage.setItem(STORAGE_KEY, token);
      setPasscode(token);
      setRegistrations(data.registrations || []);
      setDoubts(data.doubts || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load records.');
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
          throw new Error(data.error || 'Unable to load records.');
        }
        if (!cancelled) {
          setRegistrations(data.registrations || []);
          setDoubts(data.doubts || []);
          setError('');
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load records.');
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
    loadData(trimmed);
  };

  const handleDownloadCsv = async (type) => {
    if (!passcode) return;
    setError('');
    const isDoubts = type === 'doubts';
    const endpoint = isDoubts ? '/api/admin/doubts.csv' : '/api/admin/registrations.csv';
    const filename = isDoubts ? 'yogaflow-doubts.csv' : 'yogaflow-early-access.csv';

    try {
      const res = await fetch(endpoint, {
        headers: { Authorization: `Bearer ${passcode}` },
      });
      if (!res.ok) {
        throw new Error('Failed to export CSV.');
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export CSV.');
    }
  };

  const handleDelete = async (type, id) => {
    if (!passcode) return;
    setError('');
    const endpoint =
      type === 'doubts'
        ? `/api/admin/doubts/${id}`
        : `/api/admin/registrations/${id}`;
    try {
      const res = await fetch(endpoint, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${passcode}` },
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Unable to delete entry.');
      }
      if (type === 'doubts') {
        setDoubts((prev) => prev.filter((item) => item.id !== id));
      } else {
        setRegistrations((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to delete entry.');
    }
  };

  const handleSignOut = () => {
    window.sessionStorage.removeItem(STORAGE_KEY);
    setPasscode('');
    setInputPasscode('');
    setRegistrations([]);
    setDoubts([]);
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
            <span>YOGA Flow · Early Access &amp; Doubts Database</span>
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
            <h1 className="admin-card__title">Admin Database</h1>
            <p className="admin-card__sub">
              Enter your admin passcode to view and export Early Access
              registrations and Contact Doubts.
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
                {loading ? 'Unlocking...' : 'View Database'}
              </button>
            </form>
          </div>
        ) : (
          <div className="admin-stack">
            {error && (
              <div className="modal-error" role="alert">
                {error}
              </div>
            )}

            <section className="admin-card">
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
                    onClick={() => loadData(passcode)}
                    disabled={loading}
                  >
                    {loading ? 'Refreshing...' : 'Refresh'}
                  </button>
                  <button
                    type="button"
                    className="admin-btn admin-btn--primary"
                    onClick={() => handleDownloadCsv('registrations')}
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

              {registrations.length === 0 ? (
                <div className="admin-empty">No early access registrations yet.</div>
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
                              onClick={() => handleDelete('registrations', row.id)}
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
            </section>

            <section className="admin-card">
              <div className="admin-card__head">
                <div>
                  <h2 className="admin-card__title">Submitted Doubts</h2>
                  <p className="admin-card__sub">
                    Total stored: <strong>{doubts.length}</strong>
                  </p>
                </div>
                <div className="admin-actions">
                  <button
                    type="button"
                    className="admin-btn admin-btn--primary"
                    onClick={() => handleDownloadCsv('doubts')}
                  >
                    Download Doubts CSV
                  </button>
                </div>
              </div>

              {doubts.length === 0 ? (
                <div className="admin-empty">No doubts submitted yet.</div>
              ) : (
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Date</th>
                        <th>Topic</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Doubt</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {doubts.map((row) => (
                        <tr key={row.id}>
                          <td>{row.id}</td>
                          <td>{formatTimestamp(row.submitted_at)}</td>
                          <td>{row.topic}</td>
                          <td>{row.name}</td>
                          <td>
                            <a href={`mailto:${row.email}`}>{row.email}</a>
                          </td>
                          <td>
                            <a href={`tel:${row.phone}`}>{row.phone}</a>
                          </td>
                          <td className="admin-table__doubt">{row.doubt}</td>
                          <td>
                            <button
                              type="button"
                              className="admin-delete-btn"
                              onClick={() => handleDelete('doubts', row.id)}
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
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
