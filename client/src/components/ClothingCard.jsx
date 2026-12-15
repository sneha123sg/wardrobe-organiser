import { imageUrl } from "../services/api";
import { Heart, Pencil, Trash2, Plus } from "lucide-react";

export default function ClothingCard({ item, onWear, onEdit, onDelete }) {
  return (
    <article className="clothing-card">
      <div className="clothing-photo">
        {item.imageUrl ? (
          <img src={imageUrl(item.imageUrl)} />
        ) : (
          <img src="https://img.magnific.com/free-psd/organized-modern-wardrobe-closet-design-neat-clothing-storage-solutions_191095-82862.jpg?semt=ais_hybrid&w=740&q=80" />
        )}
        <span className="category-pill">{item.category}</span>
      </div>

      <div className="clothing-info">
        <div className="clothing-title">
          <div>
            <h3>{item.name}</h3>
            <p>{item.color}</p>
          </div>
          <b className="wear-count">{item.wearCount} wears</b>
        </div>
        <div className="card-bottom">
          <div className="card-actions">
            <button
              className="wear-increment"
              title="Increment wear count by one"
              onClick={() => onWear(item)}
            >
              <Plus size={17} />
              <span>Wore it</span>
            </button>

            <button title="Edit" onClick={() => onEdit(item)}>
              <Pencil size={17} />
            </button>
            <button title="Delete" onClick={() => onDelete(item)}>
              <Trash2 size={17} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
