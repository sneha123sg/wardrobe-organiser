import { useEffect, useState } from "react";
import { X, UploadCloud } from "lucide-react";

const empty = {
  name: "",
  category: "Top",
  color: "",
  purchasePrice: "",
};

export default function ItemForm({ item, onClose, onSave }) {
  const [form, setForm] = useState(empty);
  const [image, setImage] = useState(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (item)
      setForm({
        name: item.name,
        category: item.category,
        color: item.color || "",
        purchasePrice: item.purchasePrice ?? "",
      });
    else setForm(empty);
  }, [item]);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    const body = new FormData();
    Object.entries(form).forEach(([key, value]) => body.append(key, value));
    if (image) body.append("image", image);
    try {
      await onSave(body);
      onClose();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form className="modal" onSubmit={submit}>
        <div className="modal-head">
          <div>
            <span className="eyebrow">WARDROBE EDITOR</span>
            <h2>{item ? "Edit piece" : "Add a new piece"}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose}>
            <X />
          </button>
        </div>
        <label>
          Clothing name
          <input
            name="name"
            value={form.name}
            onChange={change}
            placeholder="e.g. Linen white shirt"
            required
            maxLength="80"
          />
        </label>
        <div className="form-grid">
          <label>
            Category
            <select name="category" value={form.category} onChange={change}>
              {[
                "Top",
                "Bottom",
                "Dress",
                "Shoes",
                "Outerwear",
                "Accessory",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Colour
            <input
              name="color"
              value={form.color}
              onChange={change}
              placeholder="e.g. Ivory"
            />
          </label>
        </div>
        <div className="form-grid">
          {/* <label>
            Season
            <select name="season" value={form.season} onChange={change}>
              {["All season", "Summer", "Winter", "Monsoon"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label> */}
          <label>
            Purchase price (₹)
            <input
              type="number"
              min="0"
              step="0.01"
              name="purchasePrice"
              value={form.purchasePrice}
              onChange={change}
              placeholder="0"
            />
          </label>
        </div>
        <label className="upload-box">
          <UploadCloud size={20} />
          <span>
            {image
              ? image.name
              : "Choose a clothing photo (JPG, PNG, WEBP · max 3 MB)"}
          </span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => setImage(e.target.files[0] || null)}
          />
        </label>
        <button className="btn btn-primary full" disabled={busy}>
          {busy ? "Saving..." : item ? "Save changes" : "Add to wardrobe"}
        </button>
      </form>
    </div>
  );
}
