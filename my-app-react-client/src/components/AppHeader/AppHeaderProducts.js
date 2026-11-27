function AppHeaderProducts({ count }) {
    return (
        <header className="container app-header">
            <nav>
                <ul>
                    <li>
                        <strong className="logo">🗂️ Каталог продуктів</strong>
                    </li>
                </ul>
                <ul>
                    <li>
                        <span className="badge">Продуктів: {count}</span>
                    </li>
                </ul>
            </nav>
        </header>
    );
}
   
export default AppHeaderProducts;