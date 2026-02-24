import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import '../styles/MyBookings.css';

const statusConfig = {
  confirmed: { label: 'Confirmed', icon: '✓', color: 'status-confirmed' },
  pending:   { label: 'Pending',   icon: '⏳', color: 'status-pending'   },
  cancelled: { label: 'Cancelled', icon: '✕', color: 'status-cancelled' },
  completed: { label: 'Completed', icon: '★', color: 'status-completed' },
};

const MyBookingsPage = () => {
  const { token, user } = useAuth();
  const navigate = useNavigate();

  const [bookings, setBookings]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [cancelling, setCancelling] = useState(null);
  const [filter, setFilter]       = useState('all');
  const [expandedId, setExpandedId] = useState(null);

  // ── Fetch bookings ──────────────────────────────────────────
  useEffect(() => {
    if (!token) { navigate('/my-bookings'); return; }

    const fetchBookings = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch('http://localhost:5050/api/bookings/my', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Failed to load bookings');
        setBookings(Array.isArray(data.bookings) ? data.bookings : data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [token, navigate]);

  // ── Cancel booking ──────────────────────────────────────────
  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    setCancelling(id);
    try {
      const res = await fetch(`http://localhost:5050/api/bookings/${id}/cancel`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Cancel failed');
      setBookings(prev =>
        prev.map(b => b._id === id ? { ...b, status: 'cancelled' } : b)
      );
    } catch (err) {
      alert(err.message);
    } finally {
      setCancelling(null);
    }
  };

  // ── Filter bookings ─────────────────────────────────────────
  const filtered = filter === 'all'
    ? bookings
    : bookings.filter(b => b.status === filter);

  const counts = bookings.reduce((acc, b) => {
    acc[b.status] = (acc[b.status] || 0) + 1;
    return acc;
  }, {});

  // ── Helpers ─────────────────────────────────────────────────
  const formatDate = (d) =>
    new Date(d).toLocaleDateString('en-GB', {
      weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
    });

  const isUpcoming = (visitDate) => new Date(visitDate) >= new Date();

  // ── States: loading / error / empty ─────────────────────────
  if (loading) return (
    <div className="mbp-page">
      <Navbar />
      <div className="mbp-loading">
        <div className="mbp-spinner" />
        <p>Loading your bookings…</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="mbp-page">
      <Navbar />
      <div className="mbp-empty">
        <span className="mbp-empty-icon">⚠</span>
        <h2>Something went wrong</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Try Again</button>
      </div>
    </div>
  );

  return (
    <div className="mbp-page">
      <Navbar />

      {/* ── Header ── */}
      <div className="mbp-header">
        <div className="mbp-header-inner">
          <div className="mbp-header-text">
            <h1>My Bookings</h1>
            <p>Welcome back, <strong>{user?.name || 'Traveller'}</strong> — here are all your trips</p>
          </div>
          <div className="mbp-stats">
            <div className="mbp-stat">
              <strong>{bookings.length}</strong>
              <span>Total</span>
            </div>
            <div className="mbp-stat">
              <strong>{counts.confirmed || 0}</strong>
              <span>Confirmed</span>
            </div>
            <div className="mbp-stat">
              <strong>{counts.pending || 0}</strong>
              <span>Pending</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mbp-content">

        {/* ── Filter tabs ── */}
        <div className="mbp-filters">
          {['all', 'confirmed', 'pending', 'cancelled', 'completed'].map(f => (
            <button
              key={f}
              className={`mbp-filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
              {f !== 'all' && counts[f] ? <span className="mbp-filter-count">{counts[f]}</span> : null}
              {f === 'all' && <span className="mbp-filter-count">{bookings.length}</span>}
            </button>
          ))}
        </div>

        {/* ── Empty state ── */}
        {filtered.length === 0 && (
          <div className="mbp-empty">
            <span className="mbp-empty-icon">🎫</span>
            <h2>{filter === 'all' ? 'No bookings yet' : `No ${filter} bookings`}</h2>
            <p>{filter === 'all'
              ? 'Start exploring Sri Lanka and book your first experience!'
              : `You have no ${filter} bookings at the moment.`}
            </p>
            {filter === 'all' && (
              <button onClick={() => navigate('/')}>Explore Destinations</button>
            )}
          </div>
        )}

        {/* ── Booking cards ── */}
        <div className="mbp-list">
          {filtered.map((booking) => {
            const sc = statusConfig[booking.status] || statusConfig.confirmed;
            const upcoming = isUpcoming(booking.visitDate);
            const expanded = expandedId === booking._id;

            return (
              <div
                key={booking._id}
                className={`mbp-card ${sc.color} ${expanded ? 'expanded' : ''}`}
              >
                {/* ── Card top ── */}
                <div className="mbp-card-top">
                  {/* Left: place info */}
                  <div className="mbp-card-left">
                    <div className="mbp-card-badge">
                      <span className={`mbp-status-dot ${sc.color}`} />
                      <span className="mbp-status-label">{sc.label}</span>
                      {upcoming && booking.status === 'confirmed' && (
                        <span className="mbp-upcoming-tag">Upcoming</span>
                      )}
                    </div>
                    <h3 className="mbp-card-place">{booking.place}</h3>
                    <p className="mbp-card-ticket">{booking.ticketType}</p>
                  </div>

                  {/* Right: price + ref */}
                  <div className="mbp-card-right">
                    <div className="mbp-card-total">
                      <span>{booking.currency}</span>
                      <strong>{booking.total?.toLocaleString()}</strong>
                    </div>
                    <p className="mbp-card-ref">#{booking._id?.slice(-8).toUpperCase()}</p>
                  </div>
                </div>

                {/* ── Card meta row ── */}
                <div className="mbp-card-meta">
                  <div className="mbp-meta-item">
                    <span className="mbp-meta-ico">📅</span>
                    <span>{formatDate(booking.visitDate)}</span>
                  </div>
                  <div className="mbp-meta-item">
                    <span className="mbp-meta-ico">🎟</span>
                    <span>{booking.quantity} ticket{booking.quantity > 1 ? 's' : ''}</span>
                  </div>
                  <div className="mbp-meta-item">
                    <span className="mbp-meta-ico">💳</span>
                    <span>{booking.paymentMethod === 'card' ? 'Card' : 'Bank Transfer'}</span>
                  </div>
                  <div className="mbp-meta-item">
                    <span className="mbp-meta-ico">🕐</span>
                    <span>Booked {formatDate(booking.createdAt)}</span>
                  </div>
                </div>

                {/* ── Expanded details ── */}
                {expanded && (
                  <div className="mbp-card-details">
                    <div className="mbp-details-grid">
                      <div className="mbp-detail-row">
                        <span>Full Name</span>
                        <strong>{booking.fullName}</strong>
                      </div>
                      <div className="mbp-detail-row">
                        <span>Email</span>
                        <strong>{booking.email}</strong>
                      </div>
                      <div className="mbp-detail-row">
                        <span>Phone</span>
                        <strong>{booking.phone}</strong>
                      </div>
                      <div className="mbp-detail-row">
                        <span>Place Type</span>
                        <strong>{booking.placeType}</strong>
                      </div>
                      <div className="mbp-detail-row">
                        <span>Price per ticket</span>
                        <strong>{booking.currency} {booking.price?.toLocaleString()}</strong>
                      </div>
                      <div className="mbp-detail-row">
                        <span>Payment Status</span>
                        <strong className={`pay-status ${booking.paymentStatus}`}>
                          {booking.paymentStatus}
                        </strong>
                      </div>
                      {booking.specialRequests && (
                        <div className="mbp-detail-row full">
                          <span>Special Requests</span>
                          <strong>{booking.specialRequests}</strong>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* ── Card actions ── */}
                <div className="mbp-card-actions">
                  <button
                    className="mbp-btn-details"
                    onClick={() => setExpandedId(expanded ? null : booking._id)}
                  >
                    {expanded ? 'Hide Details ▲' : 'View Details ▼'}
                  </button>

                  {booking.status === 'confirmed' && upcoming && (
                    <button
                      className="mbp-btn-cancel"
                      onClick={() => handleCancel(booking._id)}
                      disabled={cancelling === booking._id}
                    >
                      {cancelling === booking._id
                        ? <span className="mbp-btn-spinner" />
                        : 'Cancel Booking'
                      }
                    </button>
                  )}

                  <button
                    className="mbp-btn-view"
                    onClick={() => navigate(`/destination/${booking.placeSlug}`)}
                  >
                    View Place →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MyBookingsPage;