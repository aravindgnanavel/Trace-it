import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [authError, setAuthError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    setAuthError("");
    const res = login(data);
    if (!res.success) {
      setAuthError(res.message);
      return;
    }
    navigate("/discover");
  };

  return (
    <div className="auth-card">
      <h2 style={{ marginBottom: "0.35rem" }}>Sign in to TraceIt</h2>
      <p className="meta-text" style={{ marginBottom: "1.25rem" }}>
        Manage your posted items and respond to claim requests.
      </p>

      {authError && <div className="alert-error">{authError}</div>}

      <form onSubmit={handleSubmit(onSubmit)}>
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
          Log in
        </button>
      </form>

      <p style={{ marginTop: "1rem", fontSize: "0.9rem", textAlign: "center" }}>
        New here?{" "}
        <Link to="/register" style={{ color: "#4f46e5", fontWeight: 600 }}>
          Create an account
        </Link>
      </p>
    </div>
  );
}