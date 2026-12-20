import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Calendar } from "lucide-react";
import { useReports } from "../context/ReportContext";
import { useFetchItems } from "../hooks/useFetchItems";

const CATEGORIES = [
  "All",
  "Mobiles",
  "Laptops",
  "Tablets",
  "Accessories",
  "Bags",
  "Documents",
  "Keys",
  "Cameras",
];

export default function Discover() {
  const { items } = useReports();
  const { loading, error } = useFetchItems();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div
        className="card-panel"
        style={{ textAlign: "center", padding: "3rem" }}
      >
        <h3>Loading reported items...</h3>
        <p className="meta-text">Fetching community data, please wait.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert-error">
        <strong>Error:</strong> {error}
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: "1.5rem" }}>
        <h1>Discover items</h1>
        <p className="meta-text">
          Browse lost and found reports from the community.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div
        className="card-panel"
        style={{
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          alignItems: "center",
          padding: "1rem",
          marginBottom: "1.5rem",
        }}
      >
        <div style={{ position: "relative", flex: 1, minWidth: "220px" }}>
          <Search
            size={18}
            style={{
              position: "absolute",
              left: "12px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "#64748b",
            }}
          />
          <input
            type="text"
            placeholder="Search by item name or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: "100%",
              padding: "0.6rem 0.8rem 0.6rem 2.3rem",
              border: "1px solid #e2e8f0",
              borderRadius: "8px",
              fontSize: "0.95rem",
              outline: "none",
            }}
          />
        </div>

        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={
                selectedCategory === cat ? "btn-primary" : "btn-outline"
              }
              style={{ padding: "0.45rem 0.85rem", fontSize: "0.85rem" }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Items Grid */}
      {filteredItems.length === 0 ? (
        <div
          className="card-panel"
          style={{ textAlign: "center", padding: "3rem" }}
        >
          <h3>No items found</h3>
          <p className="meta-text">
            Try changing your search keyword or category filter.
          </p>
        </div>
      ) : (
        <div className="items-grid">
          {filteredItems.map((item) => (
            <Link to={`/items/${item.id}`} key={item.id} className="item-card">
              <img
                src={
                  item.image ||
                  "https://via.placeholder.com/400x250?text=No+Image"
                }
                alt={item.title}
                className="item-img"
              />
              <div className="item-body">
                <div className="badge-row">
                  <span
                    className={`badge ${
                      item.type === "Found" ? "badge-found" : "badge-lost"
                    }`}
                  >
                    {item.type}
                  </span>
                  {item.status === "Reunited" && (
                    <span className="badge badge-reunited">Reunited</span>
                  )}
                </div>

                <h3 style={{ fontSize: "1.05rem" }}>{item.title}</h3>
                <p
                  className="meta-text"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                  }}
                >
                  <MapPin size={14} /> {item.location}
                </p>
                <p
                  className="meta-text"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.3rem",
                  }}
                >
                  <Calendar size={14} /> {item.date} · {item.category}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
