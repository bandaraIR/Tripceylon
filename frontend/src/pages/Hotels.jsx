// src/pages/Hotels.jsx
import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../styles/Hotels.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5050";
const STAR_OPTIONS = [5, 4, 3, 2, 1];

/** ✅ IMPORTANT: Sidebar is OUTSIDE Hotels() to avoid input focus loss */
function HotelsSidebar({
  activeFilterCount,
  clearFilters,
  search,
  setSearch,
  city,
  setCity,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  stars,
  toggleStar,
  sortBy,
  setSortBy,
}) {
  return (
    <aside className="h-sidebar">
      <div className="h-sidebar-header">
        <span>Filters</span>
        {activeFilterCount > 0 && (
          <button className="h-clear-btn" onClick={clearFilters} type="button">
            Clear all ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Search */}
      <div className="h-filter-section">
        <p className="h-filter-label">Search</p>
        <div className="h-search-wrap">
          <span className="h-search-icon">🔍</span>
          <input
            className="h-input"
            placeholder="Hotel name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* City */}
      <div className="h-filter-section">
        <p className="h-filter-label">City</p>
        <div className="h-search-wrap">
          <span className="h-search-icon">📍</span>
          <input
            className="h-input"
            placeholder="e.g. Colombo"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>
      </div>

      {/* Price Range */}
      <div className="h-filter-section">
        <p className="h-filter-label">Price per Night (LKR)</p>
        <div className="h-price-row">
          <input
            className="h-input h-input--sm"
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />
          <span className="h-price-dash">—</span>
          <input
            className="h-input h-input--sm"
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
        </div>
      </div>

      {/* Star Rating */}
      <div className="h-filter-section">
        <p className="h-filter-label">Star Rating</p>
        <div className="h-star-filters">
          {STAR_OPTIONS.map((s) => (
            <button
              key={s}
              type="button"
              className={`h-star-filter-btn ${
                stars.includes(s) ? "h-star-filter-btn--active" : ""
              }`}
              onClick={() => toggleStar(s)}
            >
              {"★".repeat(s)}
              {"☆".repeat(5 - s)}
              <span>
                {s} Star{s > 1 ? "s" : ""}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div className="h-filter-section">
        <p className="h-filter-label">Sort By</p>
        <select
          className="h-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>
    </aside>
  );
}

export default function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter state
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [stars, setStars] = useState([]);
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get(`${API}/api/hotels`);
        setHotels(res.data.hotels || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const toggleStar = (s) =>
    setStars((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );

  const clearFilters = () => {
    setSearch("");
    setCity("");
    setMinPrice("");
    setMaxPrice("");
    setStars([]);
    setSortBy("default");
  };

  const filtered = useMemo(() => {
    let list = [...hotels];

    if (search)
      list = list.filter((h) =>
        (h.name || "").toLowerCase().includes(search.toLowerCase())
      );

    if (city)
      list = list.filter((h) =>
        (h.city || "").toLowerCase().includes(city.toLowerCase())
      );

    // NOTE: this expects starRating to be a number (1-5).
    if (stars.length)
      list = list.filter((h) => stars.includes(h.starRating));

    if (minPrice)
      list = list.filter((h) => h.pricePerNight >= Number(minPrice));

    if (maxPrice)
      list = list.filter((h) => h.pricePerNight <= Number(maxPrice));

    if (sortBy === "price-asc")
      list.sort((a, b) => a.pricePerNight - b.pricePerNight);
    if (sortBy === "price-desc")
      list.sort((a, b) => b.pricePerNight - a.pricePerNight);
    if (sortBy === "rating")
      list.sort((a, b) => (b.starRating || 0) - (a.starRating || 0));
    if (sortBy === "name") list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [hotels, search, city, stars, minPrice, maxPrice, sortBy]);

  const activeFilterCount =
    [search, city, minPrice, maxPrice].filter(Boolean).length + stars.length;

  const renderStars = (count = 0) =>
    Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`h-star ${i < count ? "h-star--on" : ""}`}>
        ★
      </span>
    ));

  return (
    <div className="h-page">
      {/* Top bar */}
      <div className="h-topbar">
        <div className="h-topbar-left">
          <h1 className="h-heading">Explore Hotels</h1>
          <p className="h-subheading">
            {loading
              ? "Loading..."
              : `${filtered.length} hotel${
                  filtered.length !== 1 ? "s" : ""
                } found`}
          </p>
        </div>

        <button
          className={`h-filter-toggle ${
            mobileFilterOpen ? "h-filter-toggle--active" : ""
          }`}
          onClick={() => setMobileFilterOpen((v) => !v)}
          type="button"
        >
          ⚙ Filters{" "}
          {activeFilterCount > 0 && (
            <span className="h-badge">{activeFilterCount}</span>
          )}
        </button>
      </div>

      <div className="h-layout">
        {/* Desktop sidebar always visible; mobile conditional */}
        <div
          className={`h-sidebar-wrap ${
            mobileFilterOpen ? "h-sidebar-wrap--open" : ""
          }`}
        >
          <HotelsSidebar
            activeFilterCount={activeFilterCount}
            clearFilters={clearFilters}
            search={search}
            setSearch={setSearch}
            city={city}
            setCity={setCity}
            minPrice={minPrice}
            setMinPrice={setMinPrice}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            stars={stars}
            toggleStar={toggleStar}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </div>

        {/* Cards */}
        <main className="h-main">
          {loading ? (
            <div className="h-loading">
              <div className="h-spinner" />
              <span>Loading hotels...</span>
            </div>
          ) : filtered.length === 0 ? (
            <div className="h-empty">
              <span className="h-empty-icon">🏨</span>
              <h3>No hotels found</h3>
              <p>Try adjusting your filters or search term.</p>
              <button className="h-clear-all-btn" onClick={clearFilters} type="button">
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="h-grid">
              {filtered.map((hotel, i) => (
                <div
                  className="h-card"
                  key={hotel._id}
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <div className="h-card-img-wrap">
                    {hotel.images?.[0] ? (
                      <img
                        src={hotel.images[0]}
                        alt={hotel.name}
                        className="h-card-img"
                      />
                    ) : (
                      <div className="h-card-img-placeholder">🏨</div>
                    )}
                    <div className="h-card-stars">
                      {renderStars(hotel.starRating)}
                    </div>
                  </div>

                  <div className="h-card-body">
                    <h3 className="h-card-name">{hotel.name}</h3>
                    <p className="h-card-location">
                      <span>📍</span> {hotel.city}
                      {hotel.district ? `, ${hotel.district}` : ""}
                    </p>

                    {hotel.description && (
                      <p className="h-card-desc">{hotel.description}</p>
                    )}

                    <div className="h-card-footer">
                      <div className="h-card-price">
                        <span className="h-card-price-amount">
                          LKR {Number(hotel.pricePerNight || 0).toLocaleString()}
                        </span>
                        <span className="h-card-price-period">/ night</span>
                      </div>

                      <Link to={`/hotels/${hotel._id}`} className="h-card-btn">
                        View Details →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}