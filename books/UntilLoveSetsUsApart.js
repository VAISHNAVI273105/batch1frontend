import { Link } from "react-router-dom";

function UntilLoveSetsUsApart() {
    return (
        <div className="book-page">

            <h1>❤️ Until Love Sets Us Apart</h1>

            <h3>Author</h3>
            <p>Aditya Nighhot</p>

            <h3>Genre</h3>
            <p>Romance</p>

            <h3>Description</h3>

            <p>
                A heartfelt romance that follows two people whose love is
                tested by destiny, sacrifice, and life's unexpected turns.
            </p>

            <br />

            <Link to="/books/home-before-dark" className="back-link">
                ← Previous
            </Link>

            <br />
            <br />

            <Link to="/books" className="back-link">
                Back to Books
            </Link>

            <br />
            <br />

            <Link
                to="/books/the-silent-patient"
                className="back-link"
            >
                Next →
            </Link>

        </div>
    );
}

export default UntilLoveSetsUsApart;