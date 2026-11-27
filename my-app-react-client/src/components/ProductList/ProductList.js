import { useState } from "react";
import ProductCard from "../ProductCard/ProductCard";

function ProductList({ categories, products, editingId, onEdit, onDelete }) {

    const [selectedCategoryId, setSelectedCategoryId] = useState("");
    const [selectedSort, setSelectedSort] = useState("");

    if (products.length === 0) {
        return (
            <p className="empty">
                Продуктів ще немає. Додайте перший за допомогою форми.
            </p>
        );
    }

    const filteredProducts = selectedCategoryId ? products.filter((product) => {
        const prodCatId = typeof product.categoryId === "object" && product.categoryId !== null ? product.categoryId._id : product.categoryId;
        return prodCatId === selectedCategoryId;
    }) : products;

    const sortedAndFilteredProducts = [...filteredProducts].sort((a, b) => {
        if (selectedSort === "FromLessToMore") {
            return a.price - b.price;
        }
        if (selectedSort === "FromMoreToLess") {
            return b.price - a.price;
        }
        return 0; 
    });

    return (
        <>
            <label>
                Фільтрування за категоріями
                <select
                    value={selectedCategoryId}
                    onChange={(e) => setSelectedCategoryId(e.target.value)}
                >
                    <option value="">Всі</option>
                    {categories.map((c) => (
                        <option key={c._id} value={c._id}>
                            {c.name}
                        </option>
                    ))}
                </select>
            </label>
            <label>
                Сортування за ціною
                <select
                    value={selectedSort}
                    onChange={(e) => setSelectedSort(e.target.value)}
                >
                    <option value="">Ніякого сортування</option>
                    <option value="FromLessToMore" >Від меншого до більшого</option>
                    <option value="FromMoreToLess" >Від більшого до меншого</option>
                </select>
            </label>

            {sortedAndFilteredProducts.length === 0 ? (
                <p className="empty">У цій категорії поки немає продуктів.</p>
            ) : (
                <div className="product-grid">
                    {sortedAndFilteredProducts.map((product) => (
                        <ProductCard
                            key={product._id}
                            categories={categories}
                            product={product}
                            selectedCategoryId={selectedCategoryId}
                            isEditing={product._id === editingId}
                            onEdit={onEdit}
                            onDelete={onDelete}
                        />
                    ))}
                </div>
            )}
        </>
    )
}

export default ProductList;