function Navbar() {
    return (
        <nav className="navbar">
            <div className="nav-brand">
                <h1>My Shop</h1>
            </div>
            <div className="nav-links">
                <a href="/">Home</a>
                <a href="/cart">Cart (0)</a>
            </div>
        </nav>
    );
}

export default Navbar;