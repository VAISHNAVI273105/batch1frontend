import { Link } from "react-router-dom";

function AlexMichaelides() {
    return (
        <div className="author-page">

            <h1>Alex Michaelides</h1>

            <p><b>Country :</b> Cyprus</p>

            <p><b>Famous Book :</b> The Silent Patient</p>

            <p>
                Alex Michaelides is famous for psychological thrillers
                with gripping mysteries.
            </p>

            <Link to="/authors" className="back-link">← Back to Authors</Link>

        </div>
    );
}

export default AlexMichaelides;