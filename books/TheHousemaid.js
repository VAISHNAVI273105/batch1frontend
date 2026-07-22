import { Link } from "react-router-dom";

function TheHousemaid() {
    return (
        <div className="book-page">

            <h1>🏠 The Housemaid</h1>

            <h3>Author</h3>
            <p>Freida McFadden</p>

            <h3>Genre</h3>
            <p>Thriller, Mystery</p>

            <h3>Description</h3>

            <p>
                A housemaid discovers that the family she works for hides
                terrifying secrets behind closed doors.
            </p>

            <br />

            <Link
                to="/books/the-silent-patient"
                className="back-link"
            >
                ← Previous
            </Link>

            <br /><br />

            <Link to="/books" className="back-link">
                Back to Books
            </Link>

            <br /><br />

            <Link
            to="/books/verity"
            className="back-link"
        >
                Next →
            </Link>

        </div>
    );
}

export default TheHousemaid;