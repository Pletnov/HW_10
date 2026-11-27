import { useState, useEffect } from 'react';

function ProductForm({ categories, editingProduct, onSubmit, onCancel }) {
    const [title, setTitle] = useState('');
    const [sku, setSku] = useState('');
    const [price, setPrice] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [description, setDescription] = useState('');
    const [saving, setSaving] = useState(false);

    const isEditMode = editingProduct !== null;

    useEffect(() => {
        if (editingProduct) {
            setTitle(editingProduct.title);
            setSku(editingProduct.sku || '');
            setPrice(editingProduct.price);
            const catId = editingProduct.categoryId 
                ? (typeof editingProduct.categoryId === 'object' ? editingProduct.categoryId._id : editingProduct.categoryId) 
                : '';
            setCategoryId(catId);
            setDescription(editingProduct.description);
        } else {
            setTitle('');
            setSku('');
            setPrice('');
            setCategoryId('');
            setDescription('');
        }
    }, [editingProduct]);

    async function handleSubmit(event) {
        event.preventDefault();
        if (title.trim() === '') {
            return;
        }

        setSaving(true);
        const ok = await onSubmit({
            title: title.trim(),
            sku: sku.trim(),
            price: Number(price),
            categoryId: categoryId,
            description: description.trim()
        });
        setSaving(false);
        if (ok && !isEditMode) {
            setTitle('');
            setSku('');
            setPrice('');
            setCategoryId('');
            setDescription('');
        }
    }

    return (
        <article className="product-form">
            <header>
                <strong>{isEditMode ? '✏️ Редагування продукту' : '➕ Новий продукт'}</strong>
            </header>

            <form onSubmit={handleSubmit}>
                <label>
                    Назва
                    <input
                        type="text"
                        placeholder="Наприклад: Ноутбук"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </label>
                <label>
                    Артикул
                    <input
                        type="text"
                        placeholder="CLO-ON-011"
                        value={sku}
                        onChange={(e) => setSku(e.target.value)}
                        required
                    />
                </label>
                <label>
                    Ціна ₴
                    <input
                        type="number"
                        placeholder="10 ₴"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        min="0"
                        required
                    />
                </label>
                <label>
                    Категорія
                    <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
                        <option value="">— оберіть категорію —</option>
                        {categories.map((c) => (
                            <option key={c._id} value={c._id}>{c.name}</option>
                        ))}
                    </select>
                </label>
                <label>
                    Опис
                    <input
                        type="text"
                        placeholder="Big..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                    />
                </label>

                <button type="submit" aria-busy={saving} disabled={saving}>
                    {isEditMode ? 'Зберегти зміни' : 'Додати продукт'}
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

export default ProductForm;