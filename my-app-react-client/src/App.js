import { useState, useEffect } from 'react';
import { useCategories } from './hooks/useCategories';
import { useProducts } from './hooks/useProducts';
import AppMenu from './components/AppMenu/AppMenu';
import AppHeaderCategories from './components/AppHeader/AppHeaderCategories';
import AppHeaderProducts from './components/AppHeader/AppHeaderProducts';
import StatusMessage from './components/StatusMessage/StatusMessage';
import CategoryList from './components/CategoryList/CategoryList';
import CategoryForm from './components/CategoryForm/CategoryForm';
import ProductList from './components/ProductList/ProductList';
import ProductForm from './components/ProductForm/ProductForm';
import './App.css';


function App() {
  const {
    categories,
    loadingCategories,
    errorCategories,
    loadCategories,
    addCategory,
    editCategory,
    removeCategory,
  } = useCategories();

  const {
    products,
    loadingProducts,
    errorProducts,
    loadProducts,
    addProduct,
    editProduct,
    removeProduct,
  } = useProducts();

  // Яку категорію зараз редагуємо (null — режим додавання)
  const [editingCategory, setEditingCategory] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [option, setOption] = useState("categories");


  async function handleSubmitCategory(data) {
    if (editingCategory) {
      const ok = await editCategory(editingCategory._id, data);
      if (ok) {
        setEditingCategory(null);
      }
      return ok;
    }
    return addCategory(data);
  }

  async function handleSubmitProduct(data) {
    if (editingProduct) {
      const ok = await editProduct(editingProduct._id, data);
      console.log("Данні форми при збереженні продукту:", data);
      if (ok) {
        setEditingProduct(null);
      }
      return ok;
    }
    return addProduct(data);
  }

  async function handleDeleteCategory(category) {
    if (!window.confirm(`Видалити категорію «${category.name}»?`)) {
      return;
    }
    const ok = await removeCategory(category._id);
    if (ok && editingCategory && editingCategory._id === category._id) {
      setEditingCategory(null);
    }
  }

  async function handleDeleteProduct(product) {
    if (!window.confirm(`Видалити категорію «${product.name}»?`)) {
      return;
    }
    const ok = await removeProduct(product._id);
    if (ok && editingProduct && editingProduct._id === product._id) {
      setEditingProduct(null);
    }
  }

  function handleOption(data) {
    if (data !== null) {
      setOption(data);
    }
  }

  return (
    <>
      <AppMenu onClickOption={handleOption} />
      {option === "categories" ? (
        <>
          <AppHeaderCategories count={categories.length} />

          <main className="container">
            <hgroup>
              <h1>Категорії товарів</h1>
              <p>React-застосунок, який працює з нашим API на Express + MongoDB</p>
            </hgroup>

            <StatusMessage error={errorCategories} onRetry={loadCategories} />

            <div className="layout">
              <aside>
                <CategoryForm
                  editingCategory={editingCategory}
                  onSubmit={handleSubmitCategory}
                  onCancel={() => setEditingCategory(null)}
                />
              </aside>

              <section>
                {loadingCategories ? (
                  <p aria-busy="true">Завантажуємо категорії…</p>
                ) : (
                  <CategoryList
                    categories={categories}
                    editingId={editingCategory ? editingCategory._id : null}
                    onEdit={setEditingCategory}
                    onDelete={handleDeleteCategory}
                  />
                )}
              </section>
            </div>
          </main>
        </>
      ) : (
        <>
          <AppHeaderProducts count={products.length} />
          <main className="container">
            <hgroup>
              <h1>Продукти</h1>
              <p>React-застосунок, який працює з нашим API на Express + MongoDB</p>
            </hgroup>

            <StatusMessage error={errorProducts} onRetry={loadProducts} />

            <div className="layout">
              <aside>
                <ProductForm
                  categories={categories}
                  editingProduct={editingProduct}
                  onSubmit={handleSubmitProduct}
                  onCancel={() => setEditingProduct(null)}
                />
              </aside>

              <section>
                {loadingProducts ? (
                  <p aria-busy="true">Завантажуємо продукти...</p>
                ) : (
                  <ProductList
                    categories={categories}
                    products={products}
                    editingId={editingProduct ? editProduct._id : null}
                    onEdit={setEditingProduct}
                    onDelete={handleDeleteProduct}
                  />
                )}
              </section>
            </div>
          </main>
        </>
      )
      }

    </>
  );
}

export default App;