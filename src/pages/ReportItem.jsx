import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useReports } from "../context/ReportContext";

export default function ReportItem() {
  const { user } = useAuth();
  const { dispatch } = useReports();
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { type: "Found", category: "Electronics" },
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = (data) => {
    const newItem = {
      id: "item-" + Date.now(),
      title: data.title,
      type: data.type,
      category: data.category,
      location: data.location,
      date: data.date,
      description: data.description,
      image:
        imagePreview ||
        "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?w=600&q=80",
      ownerId: user.id,
      ownerName: user.name,
      status: "Open",
      claims: [],
    };

    dispatch({ type: "ADD_REPORT", payload: newItem });
    navigate("/discover");
  };

  return (
    <div className="card-panel" style={{ maxWidth: "620px", margin: "0 auto" }}>
      <h2 style={{ marginBottom: "0.35rem" }}>Report an item</h2>
      <p className="meta-text" style={{ marginBottom: "1.5rem" }}>
        Share clear details so the owner or finder can recognize it easily.
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label>Report type</label>
          <select {...register("type", { required: true })}>
            <option value="Found">I found an item</option>
            <option value="Lost">I lost an item</option>
          </select>
        </div>

        <div className="form-group">
          <label>Item name</label>
          <input
            type="text"
            placeholder="e.g., Black Leather Wallet, iPhone 15, Canon Camera"
            {...register("title", { required: "Item name is required" })}
          />
          {errors.title && <span className="error-text">{errors.title.message}</span>}
        </div>

        <div className="form-group">
          <label>Category</label>
          <select {...register("category", { required: true })}>
            <option value="Electronics">Electronics</option>
            <option value="Accessories">Accessories</option>
            <option value="Bags">Bags</option>
            <option value="Documents">Documents</option>
            <option value="Keys">Keys</option>
          </select>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              placeholder="e.g., Guindy Metro Station"
              {...register("location", { required: "Location is required" })}
            />
            {errors.location && <span className="error-text">{errors.location.message}</span>}
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              {...register("date", { required: "Date is required" })}
            />
            {errors.date && <span className="error-text">{errors.date.message}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Upload item photo (optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview"
              style={{
                width: "100%",
                maxHeight: "200px",
                objectFit: "cover",
                borderRadius: "8px",
                marginTop: "0.75rem",
                border: "1px solid #e2e8f0",
              }}
            />
          )}
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            rows="4"
            placeholder="Describe color, brand, or identifying marks..."
            {...register("description", { required: "Description is required" })}
          />
          {errors.description && <span className="error-text">{errors.description.message}</span>}
        </div>

        <button type="submit" className="btn-primary" style={{ width: "100%" }}>
          Submit report
        </button>
      </form>
    </div>
  );
}