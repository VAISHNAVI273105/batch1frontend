import { Link } from "react-router-dom";

function Authors() {
    return (
        <div>

            <h1>✍️ Our Authors</h1>

            <p>
                Meet the talented authors behind our mystery, horror,
                thriller and romance collection.
            </p>

            <ul>

                <li>
                    <Link to="/authors/riley-sager">
                        Riley Sager
                    </Link>
                </li>

                <li>
                    <Link to="/authors/aditya-nighhot">
                        Aditya Nighhot
                    </Link>
                </li>

                <li>
                    <Link to="/authors/alex-michaelides">
                        Alex Michaelides
                    </Link>
                </li>

                <li>
                    <Link to="/authors/freida-mcfadden">
                        Freida McFadden
                    </Link>
                </li>

                <li>
                    <Link to="/authors/colleen-hoover">
                        Colleen Hoover
                    </Link>
                </li>

                <li>
                    <Link to="/authors/holly-jackson">
                        Holly Jackson
                    </Link>
                </li>

            </ul>

        </div>
    );
}

export default Authors;