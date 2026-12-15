import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Leaf, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";

export default function Auth({ mode }) {
  const isRegister = mode === "register";
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const data = await api(
        `/auth/${isRegister ? "register" : "login"}`,
        null,
        { method: "POST", body: JSON.stringify(form) },
      );
      login(data);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-page">
      <section className="auth-visual">
        <div className="auth-brand">
          <Leaf /> rewear
        </div>
        <div className="auth-quote">
          <span>THE ART OF REWEARING</span>
          <h1>
            Fall in love
            <br />
            with what you
            <br />
            <i>already own.</i>
          </h1>
          <p>A thoughtful wardrobe is a more sustainable one.</p>
        </div>
        <div className="auth-bottom">
          LESS BUYING. MORE CREATING. <span>✳</span> MORE REWEARING.
        </div>
      </section>
      <section className="auth-panel">
        <div className="auth-form-wrap">
          <span className="eyebrow">A MORE MINDFUL WARDROBE</span>
          <h2>{isRegister ? "Create your space." : "Welcome back."}</h2>
          <p className="muted">
            {isRegister
              ? "Start making more of the clothes you own."
              : "Your wardrobe is right where you left it."}
          </p>
          <form onSubmit={submit}>
            {isRegister && (
              <label>
                Your name
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  required
                  maxLength="60"
                />
              </label>
            )}
            <label>
              Email address
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="At least 8 characters"
                minLength="8"
                required
              />
            </label>
            {error && <div className="error-box">{error}</div>}
            <button className="btn btn-primary full" disabled={busy}>
              {busy
                ? "Please wait..."
                : isRegister
                  ? "Create account"
                  : "Sign in"}{" "}
              <ArrowRight size={17} />
            </button>
          </form>
          <p className="auth-switch">
            {isRegister ? "Already have an account?" : "New to ReWear?"}{" "}
            <Link to={isRegister ? "/login" : "/register"}>
              {isRegister ? "Sign in" : "Create an account"}
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
