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
        <nav className="flex justify-between items-center h-16 pl-4 pr-4 py-8 bg-background">
            <div className="flex gap-6">
                <Link to="/">Home</Link>
                <Link to="/predict">Predict</Link>
                <Link to="">Leaderboard</Link>
                <Link to="/profile/me">Profile</Link>
                <Link to="/groups/me">My Groups</Link>
            </div>
            <div className="flex gap-6">
                {loggedIn  ?  (
                    <button className="bg-secondary text-black py-2 px-4 rounded-2xl 
                    font-semibold cursor-pointer hover:bg-background_hov hover:scale-105 
                    transition-transform duration-150 ease-in-out " 
                    onClick={handleLogout}>Sign Out</button>
                ) : (
                    <>
                        <Link className='text-secondary' to="/login">Login</Link>
                        <Link className='text-secondary' to="/register">Create Account</Link>
                    </>
                
                )}
            </div>
        </nav>
        </>
    );
}

export default NavBar;