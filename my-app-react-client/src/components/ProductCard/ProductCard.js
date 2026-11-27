function ProductCard({ categories, product, selectedCategoryId, isEditing, onEdit, onDelete }) {

    const categoryId = product.categoryId?._id ?? product.categoryId;
    const category = categories.find((c) => c._id === categoryId)

    if (selectedCategoryId && categoryId !== selectedCategoryId) {
        return null;
    }

    return (
        <article className={isEditing ? 'product-card is-editing' : 'product-card'}>
            <h1>{product.title}</h1>
            <h2>{product.sku}</h2>
            <h3>{product.price.toFixed(2)} ₴</h3>
            <h3>Категорія: {category ? category.name : '—'}</h3>
            <h3>{product.description}</h3>

            <footer className="card-actions">
                <button type="button" className="outline" onClick={() => onEdit(product)}>
                    Редагувати
                </button>
                <button
                    type="button"
                    className="outline secondary"
                    onClick={() => onDelete(product)}
                >
                    Видалити
                </button>
            </footer>
        </article>
    );
}

export default ProductCard;
