import { Link } from "react-router-dom";

function HomeBeforeDark() {
    return (
        <div className="book-page">

            <h1>🏚️ Home Before Dark</h1>

            <h3>Author</h3>
            <p>Riley Sager</p>

            <h3>Genre</h3>
            <p>Horror, Mystery</p>

            <h3>Description</h3>

            <p>
                Maggie returns to her childhood home, where strange events
                and hidden secrets begin to unfold, blurring the line
                between reality and the supernatural.
            </p>

            <br />

            <Link to="/books" className="back-link">
                ← Back to Books
            </Link>

            <br />
            <br />

            <Link
                to="/books/until-love-sets-us-apart"
                className="back-link"
            >
                Next →
            </Link>

        </div>
    );
}

export default HomeBeforeDark;