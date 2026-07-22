import { Link } from "react-router-dom";

function Books() {
    return (
        <div>

            <h1>📚 Our Book Collection</h1>

            <ul>

                <li>
                    <Link to="/books/home-before-dark">
                        Home Before Dark
                    </Link>
                </li>

                <li>
                    <Link to="/books/until-love-sets-us-apart">
                        Until Love Sets Us Apart
                    </Link>
                </li>

                <li>
                    <Link to="/books/the-silent-patient">
                        The Silent Patient
                    </Link>
                </li>

                <li>
                    <Link to="/books/the-housemaid">
                        The Housemaid
                    </Link>
                </li>

                <li>
                    <Link to="/books/verity">
                        Verity
                    </Link>
                </li>

                <li>
                    <Link to="/books/a-good-girls-guide-to-murder">
                        A Good Girl's Guide to Murder
                    </Link>
                </li>

            </ul>

        </div>
    );
}

export default Books;