function CategoryCard({ category, isEditing, onEdit, onDelete }) {
    return (
        <article className={isEditing ? 'category-card is-editing' : 'category-card'}>
 
            <h3>{category.name}</h3>
            <h2>{category.slug}</h2>
 
            <footer className="card-actions">
                <button type="button" className="outline" onClick={() => onEdit(category)}>
                    Редагувати
                </button>
                <button
                    type="button"
                    className="outline secondary"
                    onClick={() => onDelete(category)}
                >
                    Видалити
                </button>
            </footer>
        </article>
    );
}
 
export default CategoryCard;
 