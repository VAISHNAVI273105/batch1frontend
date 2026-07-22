import { Link } from "react-router-dom";

function TheSilentPatient() {
    return (
        <div className="book-page">

            <h1>🧠 The Silent Patient</h1>

            <h3>Author</h3>
            <p>Alex Michaelides</p>

            <h3>Genre</h3>
            <p>Psychological Thriller, Mystery</p>

            <h3>Description</h3>

            <p>
                Alicia Berenson's shocking act of violence and her refusal
                to speak create one of the most gripping psychological
                mysteries.
            </p>

            <br />

            <Link
                to="/books/until-love-sets-us-apart"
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
                to="/books/the-housemaid"
                className="back-link"
            >
                Next →
            </Link>

        </div>
    );
}

export default TheSilentPatient;