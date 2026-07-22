import { Link } from "react-router-dom";

function ColleenHoover() {
    return (
        <div className="author-page">

            <h1>Colleen Hoover</h1>

            <p><b>Country :</b> United States</p>

            <p><b>Famous Book :</b> Verity</p>

            <p>
                Colleen Hoover is known for emotional romance stories
                and psychological thrillers.
            </p>

            <Link to="/authors" className="back-link">← Back to Authors</Link>

        </div>
    );
}

export default ColleenHoover;