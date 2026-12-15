import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Shirt,
  Repeat2,
  Leaf,
  Sparkles,
  Package,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";
const COLORS = {
  Top: "#ff8a7a",
  Bottom: "#7c83fd",
  Dress: "#ed79bd",
  Shoes: "#f4b544",
  Outerwear: "#45b9a5",
  Accessory: "#a78bfa",
};

export default function Dashboard() {
  const { token, user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([api("/dashboard/summary", token), api("/clothes", token)])
      .then(([s, c]) => {
        setSummary(s);
        setItems(c);
      })
      .catch((e) => setError(e.message));
  }, [token]);
  const categories = useMemo(() => {
    const counts = {};
    items.forEach((i) => (counts[i.category] = (counts[i.category] || 0) + 1));
    return Object.entries(counts).map(([name, count]) => ({
      name,
      count,
      color: COLORS[name] || "#94a3b8",
    }));
  }, [items]);
  const total = items.length;
  let cursor = 0;
  const gradient = categories.length
    ? `conic-gradient(${categories
        .map((c) => {
          const start = cursor;
          cursor += (c.count / total) * 100;
          return `${c.color} ${start}% ${cursor}%`;
        })
        .join(",")})`
    : "conic-gradient(var(--chart-empty) 0% 100%)";
  return (
    <div className="page">
      <div className="topbar">
        <div>
          <span className="eyebrow">YOUR PERSONAL WARDROBE</span>
          <h1>
            Good things, <i>{user?.name?.split(" ")[0] || "there"}.</i>
          </h1>
          <p className="muted">Wear what you own. Love what you wear.</p>
        </div>
        <div className="date-chip">
          <Leaf size={16} /> YOUR REWEAR JOURNEY
        </div>
      </div>
      {error && <div className="error-box">{error}</div>}
      <section className="welcome-banner">
        <div>
          <span className="banner-kicker">THE REWEAR MINDSET</span>
          <h2>
            Good style has a longer life.
            <br />
            <i>Make every piece count.</i>
          </h2>
          <Link to="/wardrobe" className="banner-link">
            Explore your wardrobe <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="banner-art">
          <div className="sun" />
          <div className="plant plant-one">✳</div>
          <div className="plant plant-two">✳</div>
          <div className="banner-circle">
            RE
            <br />
            WEAR
          </div>
        </div>
      </section>
      <div className="section-heading">
        <div>
          <span className="eyebrow">YOUR COLLECTION</span>
          <h2>A little wardrobe snapshot</h2>
        </div>
        <Link to="/wardrobe" className="text-link">
          Manage pieces <ArrowUpRight size={15} />
        </Link>
      </div>
      <div className="stats-grid dashboard-stats">
        <Stat
          icon={Shirt}
          label="Pieces owned"
          value={summary?.totalItems ?? "—"}
          note="Every piece has a place"
          tone="coral"
        />
        <Stat
          icon={Repeat2}
          label="Times reworn"
          value={summary?.totalWears ?? "—"}
          note="Small habits, big impact"
          tone="violet"
        />
        <Stat
          icon={Package}
          label="Categories"
          value={categories.length}
          note="Your style, your mix"
          tone="mint"
        />
      </div>
      <section className="category-panel">
        <div className="category-copy">
          <span className="eyebrow">THE COLOUR OF YOUR CLOSET</span>
          <h2>Your wardrobe at a glance</h2>
          <p className="muted">
            See how your collection is spread across clothing categories.
          </p>
          <div className="category-legend">
            {categories.length ? (
              categories.map((c) => (
                <div className="legend-row" key={c.name}>
                  <span
                    className="legend-dot"
                    style={{ background: c.color }}
                  />
                  <span>{c.name}</span>
                  <b>{c.count}</b>
                  {/* <small>{Math.round((c.count / total) * 100)}%</small> */}
                </div>
              ))
            ) : (
              <div className="chart-empty-copy">
                Your chart will bloom when you add your first clothing piece.
              </div>
            )}
          </div>
          <Link to="/wardrobe" className="btn btn-primary chart-cta">
            {total ? "View my wardrobe" : "Add your first piece"}
            <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="pie-wrap">
          <div className="pie-chart" style={{ background: gradient }}>
            <div className="pie-hole">
              <strong>{total}</strong>
              <span>PIECES</span>
            </div>
          </div>
          <div className="pie-caption">
            <Sparkles size={15} /> Every item deserves another wear.
          </div>
        </div>
      </section>
      <div className="dashboard-footer-note">
        <Leaf size={18} />
        <span>
          <b>Rewear reminder</b> — Before buying something new, take a look at
          what you already own.
        </span>
      </div>
    </div>
  );
}
function Stat({ icon: Icon, label, value, note, tone }) {
  return (
    <div className={`stat-card stat-${tone}`}>
      <div className="stat-top">
        <span>{label}</span>
        <Icon size={19} />
      </div>
      <strong>{value}</strong>
      <small>{note}</small>
    </div>
  );
}
