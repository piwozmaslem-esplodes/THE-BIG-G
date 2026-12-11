import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/" className="navbar-logo">
                THE BIG G
            </Link>

            <div className="navbar-links">
                <Link to="/">Home</Link>
                <Link to="/courses">Courses</Link>
                <Link to="/statistics">Statistics</Link>
            </div>
        </nav>
    );
}

export default Navbar;