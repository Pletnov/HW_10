import { useState, useEffect, useCallback } from 'react';
import { getProducts, createProduct, deleteProduct, updateProduct } from '../api/productApi';

export function useProducts() {

    const [products, setProducts] = useState([]);
    const [loadingProducts, setLoading] = useState(true);   // чи йде завантаження
    const [errorProducts, setError] = useState('');         // текст помилки


    // Завантажити список із сервера
    const loadProducts = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const data = await getProducts();
            setProducts(data);
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    }, []);

    // Додати продукт. Повертає true, якщо все вдалося
    async function addProduct(product) {
        setError('');
        try {
            const created = await createProduct(product);
            setProducts((prev) => [...prev, created]);
            return true;
        } catch (e) {
            setError(e.message);
            return false;
        }
    }
    async function removeProduct(id) {
        setError('');
        try {
            await deleteProduct(id);
            setProducts((prev) => prev.filter((p) => p._id !== id));
            return true;
        } catch (e) {
            setError(e.message);
            return false;
        }
    }

    // Змінити продукт
    async function editProduct(id, product) {
        setError('');
        try {
            const updated = await updateProduct(id, product);
            setProducts((prev) => prev.map((p) => (p._id === id ? updated : p)));
            return true;
        } catch (e) {
            setError(e.message);
            return false;
        }
    }

    // Перший запит — одразу після появи компонента на сторінці
    useEffect(() => {
        loadProducts();
    }, [loadProducts]);

    return {
        products,
        loadingProducts,
        errorProducts,
        loadProducts,
        addProduct,
        editProduct,
        removeProduct
    };
}