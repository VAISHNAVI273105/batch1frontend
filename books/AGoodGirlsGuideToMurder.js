import { Link } from "react-router-dom";

function AGoodGirlsGuideToMurder() {
    return (
        <div className="book-page">

            <h1>🔍 A Good Girl's Guide to Murder</h1>

            <h3>Author</h3>
            <p>Holly Jackson</p>

            <h3>Genre</h3>
            <p>Mystery, Crime Thriller</p>

            <h3>Description</h3>

            <p>
                A determined student reopens a closed murder case and
                uncovers secrets that someone desperately wants to keep
                hidden.
            </p>

            <br />

            <Link
                to="/books/verity"
                className="back-link"
            >
                ← Previous
            </Link>

            <br /><br />

            <Link to="/books" className="back-link">
                Back to Books
            </Link>

        </div>
    );
}

export default AGoodGirlsGuideToMurder;