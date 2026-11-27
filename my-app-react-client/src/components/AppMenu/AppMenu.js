import { useState } from "react";

function AppMenu({ onClickOption }) {
    const [activeTab, setActiveTab] = useState('categories');
    return (
        <>
            <main className="container">
                <hgroup>
                    <h1>Панель управління</h1>
                </hgroup>

                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                    <button
                        onClick={() => {
                            setActiveTab('categories');
                            onClickOption("categories");
                        }}
                        style={{
                            fontWeight: activeTab === 'categories' ? 'bold' : 'normal',
                            borderBottom: activeTab === 'categories' ? '3px solid blue' : 'none'
                        }}
                    >
                        Категорії
                    </button>

                    <button
                        onClick={() => {
                            setActiveTab('products');
                            onClickOption("products");
                        }}
                        style={{
                            fontWeight: activeTab === 'products' ? 'bold' : 'normal',
                            borderBottom: activeTab === 'products' ? '3px solid blue' : 'none'
                        }}
                    >
                        Продукти
                    </button>
                </div>

            </main>
        </>
    )
}

export default AppMenu;