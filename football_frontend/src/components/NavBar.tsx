import './NavBar.css'
import { Link, useNavigate } from 'react-router';


function NavBar(
    {
        loggedIn, 
        setTokenStatus}
    : 
    {
        loggedIn: boolean, 
        setTokenStatus: React.Dispatch<React.SetStateAction<boolean>>
    }) {

    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("token");
        setTokenStatus(false);
        navigate('/');
    };
    return (
        <>
        <nav className="navigation-bar">
            <div className="nav-container">
                <Link to="/">Home</Link>
                <Link to="/predict">Predict</Link>
                <Link to="">Leaderboard</Link>
                <Link to="/profile">Profile</Link>
            </div>
            <div className="account-container">
                {loggedIn  ?  (
                    <button className="sign-out" onClick={handleLogout}>Sign Out</button>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Create Account</Link>
                    </>
                
                )}
            </div>
        </nav>
        </>
    );
}

export default NavBar;