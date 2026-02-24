import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./HotelForm.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5050";

export default function AddHotel() {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [form, setForm] = useState({
    name: "",
    district: "",
    city: "",
    address: "",
    description: "",
    pricePerNight: "",
    contactPhone: "",
    contactEmail: "",
    amenities: "",
    images: "",
    status: "published",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.district || !form.description || form.pricePerNight === "") {
      setError("Please fill required fields (Name, District, Description, Price).");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...form,
        pricePerNight: Number(form.pricePerNight),
        amenities: form.amenities,
        images: form.images,
      };

      await axios.post(`${API}/api/admin/hotels`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setLoading(false);
      navigate("/admin/dashboard");
    } catch (err) {
      setLoading(false);
      setError(err?.response?.data?.message || "Failed to create hotel");
    }
  };

  return (
    <div className="hotel-form-page">
      <h1 className="hotel-title">Add Hotel</h1>
      <p className="hotel-sub">Create a new hotel and store it in the database.</p>

      <form onSubmit={onSubmit} className="hotel-form">

        {/* ── Basic Info ── */}
        <div className="grid">
          <div className="form-section-label">Basic Information</div>

          <div className="field">
            <label>Hotel Name <span className="req">*</span></label>
            <input name="name" value={form.name} onChange={onChange} placeholder="e.g., Cinnamon Grand" />
          </div>

          <div className="field">
            <label>District <span className="req">*</span></label>
            <input name="district" value={form.district} onChange={onChange} placeholder="e.g., Colombo" />
          </div>

          <div className="field">
            <label>City</label>
            <input name="city" value={form.city} onChange={onChange} placeholder="e.g., Colombo 03" />
          </div>

          <div className="field">
            <label>Address</label>
            <input name="address" value={form.address} onChange={onChange} placeholder="Street, area, etc." />
          </div>

          <div className="field">
            <label>Price Per Night (LKR) <span className="req">*</span></label>
            <input
              name="pricePerNight"
              value={form.pricePerNight}
              onChange={onChange}
              type="number"
              min="0"
              placeholder="e.g., 25000"
            />
          </div>

          <div className="field">
            <label>Status</label>
            <select name="status" value={form.status} onChange={onChange}>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>

        {/* ── Contact ── */}
        <div className="grid">
          <div className="form-section-label">Contact Details</div>

          <div className="field">
            <label>Contact Phone</label>
            <input name="contactPhone" value={form.contactPhone} onChange={onChange} placeholder="07X XXX XXXX" />
          </div>

          <div className="field">
            <label>Contact Email</label>
            <input name="contactEmail" value={form.contactEmail} onChange={onChange} placeholder="hotel@email.com" />
          </div>
        </div>

        {/* ── Description ── */}
        <div className="field">
          <label>Description <span className="req">*</span></label>
          <textarea
            name="description"
            value={form.description}
            onChange={onChange}
            placeholder="Write a short hotel description..."
            rows={5}
          />
        </div>

        {/* ── Extras ── */}
        <div className="field">
          <label>Amenities <span style={{ opacity: 0.45, fontWeight: 400 }}>(comma separated)</span></label>
          <input
            name="amenities"
            value={form.amenities}
            onChange={onChange}
            placeholder="wifi, pool, gym, parking"
          />
        </div>

        <div className="field">
          <label>Image URLs <span style={{ opacity: 0.45, fontWeight: 400 }}>(comma separated)</span></label>
          <input
            name="images"
            value={form.images}
            onChange={onChange}
            placeholder="https://...jpg, https://...png"
          />
        </div>

        {error && <div className="hotel-error">{error}</div>}

        <button disabled={loading} className={`hotel-btn${loading ? " loading" : ""}`}>
          {loading ? "Saving..." : "Save Hotel"}
        </button>

      </form>
    </div>
  );
}