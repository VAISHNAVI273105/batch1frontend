import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav>

            <h2>📚 Hidden Truths</h2>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/books">Books</Link>
                <Link to="/authors">Authors</Link>
                <Link to="/about">About</Link>
            </div>

        </nav>
    );
}

export default Navbar;