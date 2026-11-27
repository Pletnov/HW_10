import { useState, useEffect } from 'react';

// Одна форма для двох режимів: додавання і редагування
function CategoryForm({ editingCategory, onSubmit, onCancel }) {
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [saving, setSaving] = useState(false);

  const isEditMode = editingCategory !== null;

  // Коли обрали категорію для редагування — заповнюємо поля
  useEffect(() => {
    if (editingCategory) {
      setName(editingCategory.name);
      setSlug(editingCategory.slug || '');
    } else {
      setName('');
      setSlug('');
    }
  }, [editingCategory]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (name.trim() === '') {
      return;
    }

    setSaving(true);
    const ok = await onSubmit({ name: name.trim(), slug: slug.trim() });
    setSaving(false);

    // Після успішного додавання очищаємо форму
    if (ok && !isEditMode) {
      setName('');
      setSlug('');
    }
  }

  return (
    <article className="category-form">
      <header>
        <strong>{isEditMode ? '✏️ Редагування категорії' : '➕ Нова категорія'}</strong>
      </header>

      <form onSubmit={handleSubmit}>
        <label>
          Назва
          <input
            type="text"
            placeholder="Наприклад: Ноутбуки"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

        <label>
          Slug
          <input
            type="number"
            placeholder="12345"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            required
          />
        </label>

        <button type="submit" aria-busy={saving} disabled={saving}>
          {isEditMode ? 'Зберегти зміни' : 'Додати категорію'}
        </button>

        {isEditMode && (
          <button type="button" className="secondary outline" onClick={onCancel}>
            Скасувати
          </button>
        )}
      </form>
    </article>
  );
}

export default CategoryForm;