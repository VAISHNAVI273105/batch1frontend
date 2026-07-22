import { Link } from "react-router-dom";

function About() {
    return (
        <div className="about">

            <h1>📚 About Hidden Truths</h1>

            <p>
                Welcome to <b>Hidden Truths</b>, your destination for
                Mystery, Horror, Thriller and Romance books.
            </p>

            <p>
                Browse our collection, explore your favorite authors,
                and discover your next exciting read.
            </p>

            <br />

            <Link to="/" className="back-link">
                    🏠 Home
            </Link>

            <br /><br />

            <Link to="/books" className="back-link">
                📖 Books
            </Link>

        </div>
    );
}

export default About;