import './NavBar.css'
import { Link } from 'react-router';

function NavBar() {
    return (
        <>
        <nav className="navigation-bar">
            <div className="nav-container">
                <Link to="/">Home</Link>
                <Link to="/predict">Predict</Link>
                <Link to="">Leaderboard</Link>
                <Link to="">Profile</Link>
            </div>
            <div className="account-container">
                <Link to="/login">Login</Link>
                <Link to="/register">Create Account</Link>
            </div>
        </nav>
        </>
    );
}

export default NavBar;