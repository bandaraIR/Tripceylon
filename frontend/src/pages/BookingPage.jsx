import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import '../styles/BookingPage.css';

const BookingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, token } = useAuth();

  const booking = location.state;

  const [step, setStep] = useState(1); // 1=Details, 2=Payment, 3=Confirmed
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [confirmationData, setConfirmationData] = useState(null);

  const [form, setForm] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    visitDate: '',
    specialRequests: '',
    paymentMethod: 'card',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    cardName: '',
  });

  if (!booking) {
    return (
      <div className="booking-page">
        <Navbar />
        <div className="booking-error-state">
          <span>🎫</span>
          <h2>No booking selected</h2>
          <p>Please select a ticket from a destination page first.</p>
          <button onClick={() => navigate('/')}>Go Home</button>
        </div>
      </div>
    );
  }

  const handle = (e) => {
    let val = e.target.value;
    const name = e.target.name;

    // Auto-format card number
    if (name === 'cardNumber') {
      val = val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
    }
    // Auto-format expiry
    if (name === 'cardExpiry') {
      val = val.replace(/\D/g, '').slice(0, 4);
      if (val.length >= 3) val = val.slice(0, 2) + '/' + val.slice(2);
    }
    // CVV limit
    if (name === 'cardCvv') {
      val = val.replace(/\D/g, '').slice(0, 3);
    }

    setForm(f => ({ ...f, [name]: val }));
    if (error) setError('');
  };

  const validateStep1 = () => {
    if (!form.fullName.trim()) { setError('Full name is required.'); return false; }
    if (!form.email.trim()) { setError('Email is required.'); return false; }
    if (!form.phone.trim()) { setError('Phone number is required.'); return false; }
    if (!form.visitDate) { setError('Please select a visit date.'); return false; }
    const selected = new Date(form.visitDate);
    const today = new Date(); today.setHours(0,0,0,0);
    if (selected < today) { setError('Visit date cannot be in the past.'); return false; }
    return true;
  };

  const validateStep2 = () => {
    if (form.paymentMethod === 'card') {
      const rawCard = form.cardNumber.replace(/\s/g, '');
      if (rawCard.length !== 16) { setError('Enter a valid 16-digit card number.'); return false; }
      if (!form.cardExpiry.includes('/') || form.cardExpiry.length < 5) { setError('Enter a valid expiry date (MM/YY).'); return false; }
      if (form.cardCvv.length !== 3) { setError('Enter a valid 3-digit CVV.'); return false; }
      if (!form.cardName.trim()) { setError('Enter the name on card.'); return false; }
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateStep2()) return;
    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:5050/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          place: booking.place,
          placeType: booking.placeType,
          placeSlug: booking.placeSlug,
          ticketType: booking.ticketType,
          ticketId: booking.ticketId,
          price: booking.price,
          currency: booking.currency,
          quantity: booking.quantity,
          total: booking.total,
          visitDate: form.visitDate,
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          specialRequests: form.specialRequests,
          paymentMethod: form.paymentMethod,
        }),
      });

      const data = await res.json();
      console.log('Booking response:', data);

      if (!res.ok) {
        setError(data.message || 'Booking failed. Please try again.');
        setLoading(false);
        return;
      }

      setConfirmationData(data.booking);
      setStep(3);
    } catch (err) {
      console.error('Booking error:', err);
      setError('Cannot connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Today's date string for min date
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="booking-page">
      <Navbar />

      <div className="booking-wrapper">

        {/* ── Left: Form Panel ── */}
        <div className="booking-form-panel">

          {/* Step indicator */}
          {step < 3 && (
            <div className="booking-steps">
              <div className={`bstep ${step >= 1 ? 'active' : ''} ${step > 1 ? 'done' : ''}`}>
                <div className="bstep-dot">{step > 1 ? '✓' : '1'}</div>
                <span>Your Details</span>
              </div>
              <div className={`bstep-line ${step >= 2 ? 'active' : ''}`} />
              <div className={`bstep ${step >= 2 ? 'active' : ''}`}>
                <div className="bstep-dot">2</div>
                <span>Payment</span>
              </div>
            </div>
          )}

          {error && <div className="booking-error"><span>⚠</span>{error}</div>}

          {/* ── Step 1: Personal Details ── */}
          {step === 1 && (
            <div className="form-section">
              <h2>Your Details</h2>
              <p className="form-subtitle">We'll use this to send your booking confirmation</p>

              <div className="bform-grid">
                <div className="bform-group full">
                  <label>Full Name</label>
                  <div className="binput-wrap">
                    <span className="binput-ico">👤</span>
                    <input name="fullName" type="text" placeholder="Your full name" value={form.fullName} onChange={handle} />
                  </div>
                </div>

                <div className="bform-group">
                  <label>Email Address</label>
                  <div className="binput-wrap">
                    <span className="binput-ico">✉</span>
                    <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handle} />
                  </div>
                </div>

                <div className="bform-group">
                  <label>Phone Number</label>
                  <div className="binput-wrap">
                    <span className="binput-ico">📞</span>
                    <input name="phone" type="tel" placeholder="+94 77 123 4567" value={form.phone} onChange={handle} />
                  </div>
                </div>

                <div className="bform-group full">
                  <label>Visit Date</label>
                  <div className="binput-wrap">
                    <span className="binput-ico">📅</span>
                    <input name="visitDate" type="date" min={today} value={form.visitDate} onChange={handle} />
                  </div>
                </div>

                <div className="bform-group full">
                  <label>Special Requests <span className="opt">(optional)</span></label>
                  <textarea
                    name="specialRequests"
                    placeholder="Any dietary needs, accessibility requirements, or special requests..."
                    value={form.specialRequests}
                    onChange={handle}
                    rows={3}
                  />
                </div>
              </div>

              <button
                className="booking-next-btn"
                onClick={() => { if (validateStep1()) { setError(''); setStep(2); } }}
              >
                Continue to Payment <span>→</span>
              </button>
            </div>
          )}

          {/* ── Step 2: Payment ── */}
          {step === 2 && (
            <div className="form-section">
              <h2>Payment</h2>
              <p className="form-subtitle">Your payment info is secure and encrypted</p>

              {/* Payment method toggle */}
              <div className="payment-methods">
                {['card', 'bank'].map(method => (
                  <button
                    key={method}
                    className={`pm-btn ${form.paymentMethod === method ? 'active' : ''}`}
                    onClick={() => setForm(f => ({ ...f, paymentMethod: method }))}
                    type="button"
                  >
                    {method === 'card' ? '💳 Credit / Debit Card' : '🏦 Bank Transfer'}
                  </button>
                ))}
              </div>

              {form.paymentMethod === 'card' && (
                <div className="bform-grid">
                  <div className="bform-group full">
                    <label>Card Number</label>
                    <div className="binput-wrap">
                      <span className="binput-ico">💳</span>
                      <input name="cardNumber" type="text" placeholder="1234 5678 9012 3456" value={form.cardNumber} onChange={handle} />
                    </div>
                  </div>

                  <div className="bform-group full">
                    <label>Name on Card</label>
                    <div className="binput-wrap">
                      <span className="binput-ico">👤</span>
                      <input name="cardName" type="text" placeholder="As printed on card" value={form.cardName} onChange={handle} />
                    </div>
                  </div>

                  <div className="bform-group">
                    <label>Expiry Date</label>
                    <div className="binput-wrap">
                      <span className="binput-ico">📅</span>
                      <input name="cardExpiry" type="text" placeholder="MM/YY" value={form.cardExpiry} onChange={handle} />
                    </div>
                  </div>

                  <div className="bform-group">
                    <label>CVV</label>
                    <div className="binput-wrap">
                      <span className="binput-ico">🔒</span>
                      <input name="cardCvv" type="password" placeholder="•••" value={form.cardCvv} onChange={handle} />
                    </div>
                  </div>
                </div>
              )}

              {form.paymentMethod === 'bank' && (
                <div className="bank-transfer-info">
                  <div className="bank-row"><span>Bank</span><strong>Bank of Ceylon</strong></div>
                  <div className="bank-row"><span>Account Name</span><strong>TripCeylon Pvt Ltd</strong></div>
                  <div className="bank-row"><span>Account No.</span><strong>0078 5432 1001</strong></div>
                  <div className="bank-row"><span>Branch</span><strong>Colombo Fort</strong></div>
                  <div className="bank-row"><span>Amount</span><strong>{booking.currency} {booking.total.toLocaleString()}</strong></div>
                  <p className="bank-note">⚠ Upload your bank slip after transfer. Your booking will be confirmed within 2 hours.</p>
                </div>
              )}

              <div className="step2-btns">
                <button className="booking-back-btn" onClick={() => setStep(1)}>← Back</button>
                <button
                  className={`booking-submit-btn ${loading ? 'loading' : ''}`}
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading
                    ? <span className="btn-spinner" />
                    : <>{form.paymentMethod === 'bank' ? 'Confirm Booking' : `Pay ${booking.currency} ${booking.total.toLocaleString()}`} <span>🔒</span></>
                  }
                </button>
              </div>
            </div>
          )}

          {/* ── Step 3: Confirmation ── */}
          {step === 3 && (
            <div className="confirmation-panel">
              <div className="confirm-icon">🎉</div>
              <h2>Booking Confirmed!</h2>
              <p>Your booking is confirmed. Check your email for the ticket.</p>

              {confirmationData && (
                <div className="confirm-details">
                  <div className="confirm-ref">
                    <span>Booking Reference</span>
                    <strong>#{confirmationData._id?.slice(-8).toUpperCase() || 'TC00001'}</strong>
                  </div>
                  <div className="confirm-row"><span>Place</span><strong>{confirmationData.place}</strong></div>
                  <div className="confirm-row"><span>Ticket</span><strong>{confirmationData.ticketType}</strong></div>
                  <div className="confirm-row"><span>Visit Date</span><strong>{new Date(confirmationData.visitDate).toLocaleDateString('en-GB', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}</strong></div>
                  <div className="confirm-row"><span>Tickets</span><strong>{confirmationData.quantity}x</strong></div>
                  <div className="confirm-row total"><span>Total Paid</span><strong>{confirmationData.currency} {confirmationData.total.toLocaleString()}</strong></div>
                </div>
              )}

              <div className="confirm-actions">
                <button className="confirm-home-btn" onClick={() => navigate('/')}>Back to Home</button>
                <button className="confirm-bookings-btn" onClick={() => navigate('/my-bookings')}>View My Bookings</button>
              </div>
            </div>
          )}
        </div>

        {/* ── Right: Order Summary ── */}
        {step < 3 && (
          <div className="booking-summary-panel">
            <div className="summary-sticky">
              <h3>Order Summary</h3>

              <div className="summary-place">
                <img src={booking.image} alt={booking.place} className="summary-img" />
                <div className="summary-place-info">
                  <h4>{booking.place}</h4>
                  <span>{booking.placeType}</span>
                </div>
              </div>

              <div className="summary-divider" />

              <div className="summary-row">
                <span>Ticket Type</span>
                <strong>{booking.ticketType}</strong>
              </div>
              <div className="summary-row">
                <span>Duration</span>
                <strong>{booking.duration}</strong>
              </div>
              <div className="summary-row">
                <span>Price per person</span>
                <strong>{booking.currency} {booking.price.toLocaleString()}</strong>
              </div>
              <div className="summary-row">
                <span>Quantity</span>
                <strong>{booking.quantity} ticket{booking.quantity > 1 ? 's' : ''}</strong>
              </div>

              <div className="summary-divider" />

              <div className="summary-total">
                <span>Total</span>
                <strong>{booking.currency} {booking.total.toLocaleString()}</strong>
              </div>

              <div className="summary-benefits">
                <div className="sbenefit"><span>✓</span> Instant confirmation</div>
                <div className="sbenefit"><span>✓</span> Mobile ticket via email</div>
                <div className="sbenefit"><span>✓</span> Free cancellation (24h)</div>
                <div className="sbenefit"><span>🔒</span> Secure SSL payment</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingPage;