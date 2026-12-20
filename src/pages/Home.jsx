import { Link } from "react-router-dom";
import { useReports } from "../context/ReportContext";

export default function Home() {
  const { items } = useReports();
  const reunitedCount = items.filter((i) => i.status === "Reunited").length;

  return (
    <div>
      <section style={{ textAlign: "center", padding: "3rem 1rem 2rem" }}>
        <h1
          style={{
            fontSize: "2.4rem",
            fontWeight: 800,
            marginBottom: "0.75rem",
          }}
        >
          Lost something? Found something? Start here.
        </h1>
        <p
          className="meta-text"
          style={{
            maxWidth: "560px",
            margin: "0 auto 1.75rem",
            fontSize: "1.05rem",
          }}
        >
          A simple community board to report missing items, browse local finds,
          and verify ownership.
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          <Link to="/discover" className="btn-primary">
            Browse items
          </Link>
          <Link to="/report" className="btn-outline">
            Report an item
          </Link>
        </div>
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "1rem",
          marginTop: "2rem",
        }}
      >
        <div className="card-panel" style={{ textAlign: "center" }}>
          <h3 style={{ fontSize: "1.8rem", color: "#4f46e5" }}>
            {items.length}
          </h3>
          <p className="meta-text">Active reports</p>
        </div>
        <div className="card-panel" style={{ textAlign: "center" }}>
          <h3 style={{ fontSize: "1.8rem", color: "#059669" }}>
            {reunitedCount}
          </h3>
          <p className="meta-text">Items reunited</p>
        </div>
        <div className="card-panel" style={{ textAlign: "center" }}>
          <h3 style={{ fontSize: "1.8rem", color: "#0f172a" }}>5</h3>
          <p className="meta-text">Categories</p>
        </div>
      </section>
    </div>
  );
}
