function AppHeaderCategories({ count }) {
    return (
        <header className="container app-header">
            <nav>
                <ul>
                    <li>
                        <strong className="logo">🗂️ Каталог категорій</strong>
                    </li>
                </ul>
                <ul>
                    <li>
                        <span className="badge">Категорій: {count}</span>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
   
export default AppHeaderCategories;