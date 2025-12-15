import type { Item } from '../types';

type Props = {
  items: Item[];
  onToggle: (item: Item) => Promise<void>;
  onEdit: (item: Item) => void;
  onDelete: (id: string) => Promise<void>;
};

export default function ItemList({ items, onToggle, onEdit, onDelete }: Props) {
  if (!items.length) {
    return <p className="muted">No items yet. Add your first one above.</p>;
  }

  return (
    <ul className="list">
      {items.map((item) => (
        <li key={item._id} className={item.completed ? 'completed' : ''}>
          <div>
            <div className="title-row">
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => onToggle(item)}
                aria-label={`Mark ${item.name} as ${item.completed ? 'incomplete' : 'complete'}`}
              />
              <div>
                <p className="item-name">{item.name}</p>
                <p className="muted small">
                  Qty {item.quantity}
                  {item.category ? ` · ${item.category}` : ''}
                </p>
              </div>
            </div>
          </div>
          <div className="actions">
            <button className="ghost" onClick={() => onEdit(item)}>
              Edit
            </button>
            <button className="danger" onClick={() => onDelete(item._id)}>
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}



