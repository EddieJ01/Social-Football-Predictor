import './NavBar.css'

function NavBar() {
    return (
        <>
        <nav className="navigation-bar">
            <div className="nav-container">
                <a href="">Home</a>
                <a href="">Predict</a>
                <a href="">Leaderboard</a>
                <a href="">Profile</a>
            </div>
            <div className="account-container">
                <a href="">Login</a>
                <a href="">Create Account</a>
            </div>
        </nav>
        </>
    );
}

export default NavBar;