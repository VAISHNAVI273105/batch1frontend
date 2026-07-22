import { Link } from "react-router-dom";

function HollyJackson() {
    return (
        <div className="author-page">

            <h1>Holly Jackson</h1>

            <p><b>Country :</b> United Kingdom</p>

            <p><b>Famous Book :</b> A Good Girl's Guide to Murder</p>

            <p>
                Holly Jackson is known for exciting mystery novels and
                crime fiction for young adults.
            </p>

            <Link to="/authors" className="back-link">← Back to Authors</Link>

        </div>
    );
}

export default HollyJackson;