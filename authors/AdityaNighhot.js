import { Link } from "react-router-dom";

function AdityaNighhot() {
    return (
        <div className="author-page">

            <h1>Aditya Nighhot</h1>

            <p><b>Country :</b> India</p>

            <p><b>Famous Book :</b> Until Love Sets Us Apart</p>

            <p>
                Aditya Nighhot writes emotional romance novels that
                explore love, relationships and destiny.
            </p>

            <Link to="/authors" className="back-link">← Back to Authors</Link>

        </div>
    );
}

export default AdityaNighhot;