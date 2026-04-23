import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { useAuth } from '../context/AuthContext';
import GrievanceForm from '../components/GrievanceForm';
import GrievanceCard from '../components/GrievanceCard';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  const { student, logout } = useAuth();
  const navigate = useNavigate();

  const [grievances, setGrievances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingGrievance, setEditingGrievance] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [error, setError] = useState('');

  const fetchGrievances = useCallback(async () => {
    setLoading(true);
    try {
      const res = await API.get('/grievances');
      setGrievances(res.data);
      setSearchResults(null);
    } catch (err) {
      setError('Failed to load grievances');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGrievances();
  }, [fetchGrievances]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return fetchGrievances();
    try {
      const res = await API.get(`/grievances/search?title=${searchQuery}`);
      setSearchResults(res.data);
    } catch (err) {
      setError('Search failed');
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setSearchResults(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this grievance?')) return;
    try {
      await API.delete(`/grievances/${id}`);
      fetchGrievances();
    } catch {
      setError('Delete failed');
    }
  };

  const handleEdit = (grievance) => {
    setEditingGrievance(grievance);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingGrievance(null);
  };

  const handleFormSuccess = () => {
    handleFormClose();
    fetchGrievances();
  };

  const displayed = searchResults !== null ? searchResults : grievances;

  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <span className={styles.brandIcon}>⚖</span>
          <span>Grievance<br />Portal</span>
        </div>
        <div className={styles.studentInfo}>
          <div className={styles.avatar}>{student?.name?.[0]?.toUpperCase()}</div>
          <div>
            <div className={styles.studentName}>{student?.name}</div>
            <div className={styles.studentEmail}>{student?.email}</div>
          </div>
        </div>
        <nav className={styles.nav}>
          <button className={`${styles.navBtn} ${styles.active}`}>📋 My Grievances</button>
          <button className={styles.navBtn} onClick={() => { setShowForm(true); setEditingGrievance(null); }}>
            ➕ New Grievance
          </button>
        </nav>
        <button className={styles.logoutBtn} onClick={handleLogout}>🚪 Logout</button>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.pageTitle}>My Grievances</h1>
            <p className={styles.pageSubtitle}>{grievances.length} complaint{grievances.length !== 1 ? 's' : ''} submitted</p>
          </div>
          <button className={styles.newBtn} onClick={() => { setShowForm(true); setEditingGrievance(null); }}>
            + New Grievance
          </button>
        </header>

        {/* Search */}
        <form onSubmit={handleSearch} className={styles.searchBar}>
          <input
            type="text"
            placeholder="Search by title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit">Search</button>
          {searchResults !== null && (
            <button type="button" onClick={handleClearSearch} className={styles.clearBtn}>Clear</button>
          )}
        </form>

        {searchResults !== null && (
          <div className={styles.searchLabel}>
            Showing {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for "{searchQuery}"
          </div>
        )}

        {error && <div className={styles.error}>{error}</div>}

        {loading ? (
          <div className={styles.empty}>Loading...</div>
        ) : displayed.length === 0 ? (
          <div className={styles.empty}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
            No grievances found.
            {searchResults === null && (
              <button className={styles.newBtn} style={{ marginTop: '1rem' }} onClick={() => setShowForm(true)}>
                Submit your first grievance
              </button>
            )}
          </div>
        ) : (
          <div className={styles.grid}>
            {displayed.map((g) => (
              <GrievanceCard
                key={g._id}
                grievance={g}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      {showForm && (
        <div className={styles.overlay} onClick={handleFormClose}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <GrievanceForm
              existing={editingGrievance}
              onSuccess={handleFormSuccess}
              onCancel={handleFormClose}
            />
          </div>
        </div>
      )}
    </div>
  );
}
