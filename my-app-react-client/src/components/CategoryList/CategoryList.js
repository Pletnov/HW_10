import CategoryCard from '../CategoryCard/CategoryCard';
 
function CategoryList({ categories, editingId, onEdit, onDelete }) {
  if (categories.length === 0) {
    return (
      <p className="empty">
        Категорій ще немає. Додайте першу за допомогою форми.
      </p>
    );
  }
 
  return (
    <div className="category-grid">
      {categories.map((category) => (
        <CategoryCard
            key={category._id}
            category={category}
            isEditing={category._id === editingId}
            onEdit={onEdit}
            onDelete={onDelete}
            />
      ))}
    </div>
  );
}
 
export default CategoryList;