import { Link } from "react-router-dom";

function RileySager() {
    return (
        <div className="author-page">

            <h1>Riley Sager</h1>

            <p><b>Country :</b> United States</p>

            <p><b>Famous Book :</b> Home Before Dark</p>

            <p>
                Riley Sager is known for writing suspenseful horror and
                mystery novels with unexpected twists.
            </p>

            <Link to="/authors" className="back-link">← Back to Authors</Link>

        </div>
    );
}

export default RileySager;