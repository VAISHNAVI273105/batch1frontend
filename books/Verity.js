import { Link } from "react-router-dom";

function Verity() {
    return (
        <div className="book-page">

            <h1>💔 Verity</h1>

            <h3>Author</h3>
            <p>Colleen Hoover</p>

            <h3>Genre</h3>
            <p>Romance, Psychological Thriller</p>

            <h3>Description</h3>

            <p>
                A struggling writer uncovers disturbing truths while
                completing another author's unfinished manuscript.
            </p>

            <br />

            <Link
                to="/books/the-housemaid"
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
                to="/books/a-good-girls-guide-to-murder"
                className="back-link"
            >
                Next →
            </Link>

        </div>
    );
}

export default Verity;