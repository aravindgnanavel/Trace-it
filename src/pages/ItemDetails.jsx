import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, Calendar, Tag, User, ArrowLeft } from "lucide-react";
import { useReports } from "../context/ReportContext";
import { useAuth } from "../context/AuthContext";

export default function ItemDetails() {
  const { id } = useParams();
  const { items, dispatch } = useReports();
  const { user } = useAuth();
  const [claimMessage, setClaimMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const item = items.find((i) => i.id === id);

  if (!item) {
    return (
      <div className="card-panel" style={{ textAlign: "center" }}>
        <h3>Item not found</h3>
        <Link
          to="/discover"
          className="btn-primary"
          style={{ marginTop: "1rem" }}
        >
          Back to Discover
        </Link>
      </div>
    );
  }

  const isOwner = user && user.id === item.ownerId;
  const alreadyClaimed =
    user && (item.claims || []).some((c) => c.claimantId === user.id);

  const handleClaim = (e) => {
    e.preventDefault();
    if (!claimMessage.trim()) return;

    dispatch({
      type: "ADD_CLAIM",
      payload: {
        itemId: item.id,
        claim: {
          id: "claim-" + Date.now(),
          claimantId: user.id,
          claimantName: user.name,
          message: claimMessage,
          status: "Pending",
          date: new Date().toISOString().split("T")[0],
        },
      },
    });
    setClaimMessage("");
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: "820px", margin: "0 auto" }}>
      <Link
        to="/discover"
        className="btn-text"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.35rem",
          marginBottom: "1rem",
        }}
      >
        <ArrowLeft size={16} /> Back to Discover
      </Link>

      <div className="card-panel">
        <img
          src={
            item.image || "https://via.placeholder.com/800x400?text=No+Image"
          }
          alt={item.title}
          style={{
            width: "100%",
            height: "360px",
            objectFit: "cover",
            objectPosition: "center",
            padding: 0,
            borderRadius: "10px",
            marginBottom: "1.25rem",
            display: "block",
          }}
        />

        <div className="badge-row" style={{ marginBottom: "0.75rem" }}>
          <span
            className={`badge ${item.type === "Found" ? "badge-found" : "badge-lost"}`}
          >
            {item.type}
          </span>
          <span
            className={`badge ${item.status === "Reunited" ? "badge-reunited" : "badge-found"}`}
          >
            Status: {item.status}
          </span>
        </div>

        <h1 style={{ fontSize: "1.8rem", marginBottom: "0.5rem" }}>
          {item.title}
        </h1>
        <p style={{ marginBottom: "1.25rem", color: "#334155" }}>
          {item.description}
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "0.75rem",
            padding: "1rem",
            background: "#f8fafc",
            borderRadius: "8px",
            marginBottom: "1.5rem",
          }}
        >
          <p
            className="meta-text"
            style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}
          >
            <MapPin size={15} /> {item.location}
          </p>
          <p
            className="meta-text"
            style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}
          >
            <Calendar size={15} /> {item.date}
          </p>
          <p
            className="meta-text"
            style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}
          >
            <Tag size={15} /> {item.category}
          </p>
          <p
            className="meta-text"
            style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}
          >
            <User size={15} /> Posted by {item.ownerName}
          </p>
        </div>

        {/* Claim Section */}
        <hr
          style={{
            border: "none",
            borderTop: "1px solid #e2e8f0",
            margin: "1.5rem 0",
          }}
        />

        {!user ? (
          <div
            className="alert-error"
            style={{ background: "#eef2ff", color: "#4338ca" }}
          >
            Please{" "}
            <Link
              to="/login"
              style={{ fontWeight: 700, textDecoration: "underline" }}
            >
              log in
            </Link>{" "}
            to submit a claim request for this item.
          </div>
        ) : isOwner ? (
          <div className="alert-success">
            This is your report. You cannot claim your own item — check{" "}
            <strong>My Reports</strong> to review incoming claims.
          </div>
        ) : item.status === "Reunited" ? (
          <div className="alert-success">
            This item has already been reunited with its owner.
          </div>
        ) : alreadyClaimed || submitted ? (
          <div className="alert-success">
            Your claim request has been sent to {item.ownerName}.
          </div>
        ) : (
          <form onSubmit={handleClaim}>
            <h3 style={{ marginBottom: "0.5rem" }}>Claim this item</h3>
            <p className="meta-text" style={{ marginBottom: "0.75rem" }}>
              Provide proof of ownership (unique marks, contents, serial number,
              etc.).
            </p>
            <div className="form-group">
              <textarea
                rows="3"
                placeholder="Write a message explaining why this item belongs to you..."
                value={claimMessage}
                onChange={(e) => setClaimMessage(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-primary">
              Submit claim request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
