import { useEffect, useState } from 'react';
import ItemForm from '../components/ItemForm';
import ItemList from '../components/ItemList';
import { itemService } from '../services/api';
import type { Item, ItemInput } from '../types';

type Props = {
  token: string;
};

export default function Dashboard({ token }: Props) {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Item | null>(null);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        const data = await itemService.getItems(token);
        setItems(data);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Could not load items';
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [token]);

  const handleCreate = async (data: ItemInput) => {
    try {
      const newItem = await itemService.createItem(data, token);
      setItems((prev) => [newItem, ...prev]);
      setError(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not add item';
      setError(message);
    }
  };

  const handleUpdate = async (data: ItemInput) => {
    if (!editing) return;
    try {
      const updated = await itemService.updateItem(editing._id, data, token);
      setItems((prev) => prev.map((item) => (item._id === updated._id ? updated : item)));
      setEditing(null);
      setError(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not update item';
      setError(message);
    }
  };

  const handleToggle = async (item: Item) => {
    try {
      const updated = await itemService.updateItem(
        item._id,
        { completed: !item.completed },
        token
      );
      setItems((prev) => prev.map((it) => (it._id === updated._id ? updated : it)));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not toggle item';
      setError(message);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await itemService.deleteItem(id, token);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Could not delete item';
      setError(message);
    }
  };

  return (
    <div className="grid">
      <div className="card">
        <div className="card-header">
          <div>
            <p className="eyebrow">{editing ? 'Edit item' : 'Add item'}</p>
            <h2>{editing ? 'Update item' : 'New item'}</h2>
          </div>
          {editing ? (
            <button className="ghost" onClick={() => setEditing(null)}>
              Cancel
            </button>
          ) : null}
        </div>
        <ItemForm
          onSubmit={editing ? handleUpdate : handleCreate}
          initial={editing}
          isEditing={Boolean(editing)}
        />
        {error ? <p className="error">{error}</p> : null}
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <p className="eyebrow">Your items</p>
            <h2>Shopping list</h2>
          </div>
          {loading ? <span className="pill">Loading...</span> : null}
        </div>
        {loading ? <p className="muted">Fetching items...</p> : null}
        {!loading ? (
          <ItemList
            items={items}
            onToggle={handleToggle}
            onEdit={setEditing}
            onDelete={handleDelete}
          />
        ) : null}
      </div>
    </div>
  );
}



