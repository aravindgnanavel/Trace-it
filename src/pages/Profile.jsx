import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user.name || "");
  const [location, setLocation] = useState(user.location || "");
  const [bio, setBio] = useState(user.bio || "");
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ name, location, bio });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="card-panel" style={{ maxWidth: "560px", margin: "0 auto" }}>
      <h2 style={{ marginBottom: "0.35rem" }}>Your Profile</h2>
      <p className="meta-text" style={{ marginBottom: "1.25rem" }}>
        Keep your contact name and neighborhood updated.
      </p>

      {saved && <div className="alert-success">Profile updated successfully!</div>}

      <form onSubmit={handleSave}>
        <div className="form-group">
          <label>Email address (read-only)</label>
          <input type="email" value={user.email} disabled style={{ background: "#f1f5f9" }} />
        </div>

        <div className="form-group">
          <label>Full name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Location / Neighborhood</label>
          <input
            type="text"
            placeholder="e.g., Chennai"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Short bio</label>
          <textarea
            rows="3"
            placeholder="Tell your community a bit about yourself..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-primary" style={{ width: "100%" }}>
          Save changes
        </button>
      </form>
    </div>
  );
}