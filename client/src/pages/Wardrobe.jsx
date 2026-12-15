import { useEffect, useMemo, useState } from "react";
import { Plus, Search, SlidersHorizontal, Leaf } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";
import ClothingCard from "../components/ClothingCard";
import ItemForm from "../components/ItemForm";

export default function Wardrobe() {
  const { token } = useAuth();
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  
  async function load() {
    try {
      setItems(await api("/clothes", token));
    } catch (e) {
      setError(e.message);
    }
  }
  useEffect(() => {
    load();
  }, [token]);
  const filtered = useMemo(
    () =>
      items.filter(
        (i) =>
          (category === "All" || i.category === category) &&
          `${i.name} ${i.color}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [items, category, query],
  );

  async function save(body) {
    try {
      await api(editing ? `/clothes/${editing._id}` : "/clothes", token, {
        method: editing ? "PUT" : "POST",
        body,
      });
      setEditing(null);
      await load();
    } catch (e) {
      setError(e.message);
      throw e;
    }
  }
  async function wear(item) {
    try {
      await api(`/clothes/${item._id}/wear`, token, {
        method: "POST",
        body: JSON.stringify({}),
      });
      await load();
    } catch (e) {
      setError(e.message);
    }
  }
  async function remove(item) {
    if (!confirm(`Delete "${item.name}" from your wardrobe?`)) return;
    try {
      await api(`/clothes/${item._id}`, token, { method: "DELETE" });
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="page">
      <div className="topbar">
        <div>
          <span className="eyebrow">YOUR COLLECTION</span>
          <h1>
            My <i>wardrobe.</i>
          </h1>
          <p className="muted">
            Everything you own, all in one thoughtful place.
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditing(null);
            setModal(true);
          }}
        >
          <Plus size={17} /> Add a piece
        </button>
      </div>
      <div className="toolbar">
        <div className="search-box">
          <Search size={17} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search your pieces..."
          />
        </div>
        <div className="filter-box">
          <SlidersHorizontal size={16} />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {[
              "All",
              "Top",
              "Bottom",
              "Dress",
              "Shoes",
              "Outerwear",
              "Accessory",
            ].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <span className="result-count">{filtered.length} PIECES</span>
      </div>
      {error && <div className="error-box">{error}</div>}
      {filtered.length ? (
        <div className="clothing-grid">
          {filtered.map((item) => (
            <ClothingCard
              key={item._id}
              item={item}
              onWear={wear}
              onEdit={(i) => {
                setEditing(i);
                setModal(true);
              }}
              onDelete={remove}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Leaf size={30} />
          <h3>
            {items.length
              ? "No matching pieces."
              : "Your wardrobe starts here."}
          </h3>
          <p>
            {items.length
              ? "Try another search or category."
              : "Add your first piece and start building a wardrobe you love."}
          </p>
          {!items.length && (
            <button className="btn btn-primary" onClick={() => setModal(true)}>
              <Plus size={16} /> Add your first piece
            </button>
          )}
        </div>
      )}
      {modal && (
        <ItemForm
          item={editing}
          onClose={() => {
            setModal(false);
            setEditing(null);
          }}
          onSave={save}
        />
      )}
    </div>
  );
}
