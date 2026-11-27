import { useState, useEffect, useCallback } from 'react';
import { getCategories, createCategory, deleteCategory, updateCategory } from '../api/categoryApi';

export function useCategories() {

    const [categories, setCategories] = useState([]);
    const [loadingCategories, setLoading] = useState(true);   // чи йде завантаження
    const [errorCategories, setError] = useState('');         // текст помилки


    // Завантажити список із сервера
    const loadCategories = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const data = await getCategories();
            setCategories(data);
        } catch (e) {
            const errorMessage = e.response?.data?.error?.message || e.response?.data?.message || e.message || "Сталася помилка";
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    }, []);

    // Додати категорію. Повертає true, якщо все вдалося
    async function addCategory(category) {
        setError('');
        try {
            const created = await createCategory(category);
            setCategories((prev) => [...prev, created]);
            return true;
        } catch (e) {
            const errorMessage = e.response?.data?.error?.message || e.response?.data?.message || e.message || "Сталася помилка";
            setError(errorMessage);
            return false;
        }
    }
    async function removeCategory(id) {
        setError('');
        try {
            await deleteCategory(id);
            setCategories((prev) => prev.filter((c) => c._id !== id));
            return true;
        } catch (e) {
            const errorMessage = e.response?.data?.error?.message || e.response?.data?.message || e.message || "Сталася помилка";
            setError(errorMessage);
            return false;
        }
    }

    // Змінити категорію
    async function editCategory(id, category) {
        setError('');
        try {
            const updated = await updateCategory(id, category);
            setCategories((prev) => prev.map((c) => (c._id === id ? updated : c)));
            return true;
        } catch (e) {
            const errorMessage = e.response?.data?.error?.message || e.response?.data?.message || e.message || "Сталася помилка";
            setError(errorMessage);
            return false;
        }
    }

    // Перший запит — одразу після появи компонента на сторінці
    useEffect(() => {
        loadCategories();
    }, [loadCategories]);

    return {
        categories,
        loadingCategories,
        errorCategories,
        loadCategories,
        addCategory,
        removeCategory,
        editCategory
    };
}