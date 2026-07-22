import { Link } from "react-router-dom";

function FreidaMcFadden() {
    return (
       <div className="author-page">

            <h1>Freida McFadden</h1>

            <p><b>Country :</b> United States</p>

            <p><b>Famous Book :</b> The Housemaid</p>

            <p>
                Freida McFadden writes bestselling psychological
                thrillers and mystery novels.
            </p>

            <Link to="/authors" className="back-link">← Back to Authors</Link>

        </div>
    );
}

export default FreidaMcFadden;