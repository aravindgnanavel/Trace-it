import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [authError, setAuthError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    setAuthError("");
    const res = registerUser(data);
    if (!res.success) {
      setAuthError(res.message);
      return;
    }
    navigate("/discover");
  };

  return (
    <div className="auth-card">
      <h2 style={{ marginBottom: "0.35rem" }}>Create an account</h2>
      <p className="meta-text" style={{ marginBottom: "1.25rem" }}>
        Report lost or found items and track claims in one place.
      </p>

      {authError && <div className="alert-error">{authError}</div>}

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label>Full name</label>
          <input
            type="text"
            placeholder="Your name"
            {...register("name", { required: "Full name is required" })}
          />
          {errors.name && <span className="error-text">{errors.name.message}</span>}
        </div>

        <div className="form-group">
          <label>Email address</label>
          <input
            type="email"
            placeholder="Enter Your Email Address"
            {...register("email", { required: "Enter Your Email Address" })}
          />
          {errors.email && <span className="error-text">{errors.email.message}</span>}
        </div>

        <div className="form-group">
          <label>Location (optional)</label>
          <input type="text" placeholder="e.g., Chennai" {...register("location")} />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 8, message: "Password must be at least 8 characters" },
            })}
          />
          {errors.password && <span className="error-text">{errors.password.message}</span>}
        </div>

        <button type="submit" className="btn-primary" style={{ width: "100%", marginTop: "0.5rem" }}>
          Create account
        </button>
      </form>

      <p style={{ marginTop: "1rem", fontSize: "0.9rem", textAlign: "center" }}>
        Already have an account?{" "}
        <Link to="/login" style={{ color: "#4f46e5", fontWeight: 600 }}>
          Log in
        </Link>
      </p>
    </div>
  );
}