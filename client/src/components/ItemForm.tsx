import { FormEvent, useEffect, useState } from 'react';
import type { ItemInput, Item } from '../types';

type Props = {
  onSubmit: (data: ItemInput) => Promise<void>;
  initial?: Item | null;
  isEditing?: boolean;
};

export default function ItemForm({ onSubmit, initial, isEditing }: Props) {
  const [form, setForm] = useState<ItemInput>({ name: '', quantity: 1, category: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initial) {
      setForm({
        name: initial.name,
        quantity: initial.quantity,
        category: initial.category || '',
        completed: initial.completed,
      });
    } else {
      setForm({ name: '', quantity: 1, category: '' });
    }
  }, [initial]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSubmit(form);
    setSaving(false);
    if (!isEditing) {
      setForm({ name: '', quantity: 1, category: '' });
    }
  };

  return (
    <form className="form inline" onSubmit={handleSubmit}>
      <div className="stack">
        <label>
          Item name
          <input
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            required
            placeholder="Milk"
          />
        </label>
      </div>
      <div className="row">
        <label>
          Quantity
          <input
            type="number"
            min={1}
            value={form.quantity}
            onChange={(e) =>
              setForm((f) => ({ ...f, quantity: Number(e.target.value) || 1 }))
            }
          />
        </label>
        <label>
          Category
          <input
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
            placeholder="Groceries"
          />
        </label>
      </div>
      <button type="submit" disabled={saving}>
        {saving ? 'Saving...' : isEditing ? 'Update item' : 'Add item'}
      </button>
    </form>
  );
}



