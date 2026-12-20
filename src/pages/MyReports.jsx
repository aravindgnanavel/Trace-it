import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useReports } from "../context/ReportContext";

export default function MyReports() {
  const { user } = useAuth();
  const { items, dispatch } = useReports();

  const myItems = items.filter((item) => item.ownerId === user.id);

  const handleClaimAction = (itemId, claimId, status) => {
    dispatch({
      type: "UPDATE_CLAIM_STATUS",
      payload: { itemId, claimId, status },
    });
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1>My Reports</h1>
          <p className="meta-text">Track items you posted and respond to claim requests.</p>
        </div>
        <Link to="/report" className="btn-primary">+ Report new item</Link>
      </div>

      {myItems.length === 0 ? (
        <div className="card-panel" style={{ textAlign: "center", padding: "3rem" }}>
          <h3>No reports yet</h3>
          <p className="meta-text" style={{ marginBottom: "1rem" }}>
            You haven't reported any lost or found items yet.
          </p>
          <Link to="/report" className="btn-primary">Post your first report</Link>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {myItems.map((item) => (
            <div key={item.id} className="card-panel">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
                <div>
                  <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.4rem" }}>
                    <span className={`badge ${item.type === "Found" ? "badge-found" : "badge-lost"}`}>
                      {item.type}
                    </span>
                    <span className={`badge ${item.status === "Reunited" ? "badge-reunited" : "badge-found"}`}>
                      {item.status}
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="meta-text">{item.location} · {item.date} · {item.category}</p>
                </div>
                <Link to={`/items/${item.id}`} className="btn-outline">View details</Link>
              </div>

              <div style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid #e2e8f0" }}>
                <h4 style={{ fontSize: "0.9rem", marginBottom: "0.5rem" }}>
                  Claim requests ({(item.claims || []).length})
                </h4>

                {(item.claims || []).length === 0 ? (
                  <p className="meta-text">No claim requests received yet.</p>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {item.claims.map((claim) => (
                      <div
                        key={claim.id}
                        style={{
                          background: "#f8fafc",
                          border: "1px solid #e2e8f0",
                          borderRadius: "8px",
                          padding: "0.85rem",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "1rem",
                          flexWrap: "wrap",
                        }}
                      >
                        <div>
                          <p style={{ fontWeight: 600, fontSize: "0.9rem" }}>
                            {claim.claimantName} <span className="meta-text">({claim.date})</span>
                          </p>
                          <p style={{ fontSize: "0.88rem", color: "#334155" }}>{claim.message}</p>
                        </div>

                        {claim.status === "Pending" ? (
                          <div style={{ display: "flex", gap: "0.5rem" }}>
                            <button
                              onClick={() => handleClaimAction(item.id, claim.id, "Accepted")}
                              className="btn-primary"
                              style={{ padding: "0.4rem 0.75rem", fontSize: "0.82rem" }}
                            >
                              Accept
                            </button>
                            <button
                              onClick={() => handleClaimAction(item.id, claim.id, "Rejected")}
                              className="btn-outline"
                              style={{ padding: "0.4rem 0.75rem", fontSize: "0.82rem", color: "#e11d48" }}
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className={`badge ${claim.status === "Accepted" ? "badge-reunited" : "badge-lost"}`}>
                            {claim.status}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}