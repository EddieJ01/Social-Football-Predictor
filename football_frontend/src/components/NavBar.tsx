import { Link, useNavigate } from 'react-router';
import type { User } from '../types/User';
import { useEffect, useRef, useState } from 'react';



function NavBar(
    {
        loggedIn,
        setTokenStatus,
        user
    }
        :
        {
            loggedIn: boolean,
            setTokenStatus: React.Dispatch<React.SetStateAction<boolean>>,
            user: User
        }) {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null); // Bug #4 fix: generic type

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) { // Bug #3 fix: typed param
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = () => {
        setIsOpen(false);
        localStorage.removeItem("token");
        setTokenStatus(false);
        navigate('/');
    };

    return (
        <>
            <nav className="flex justify-between items-center h-16 pl-4 pr-4 py-8 bg-background">
                <div className="flex gap-6">
                    <Link to="/">Home</Link>
                    <Link to="/predictions">Your Predictions</Link>
                    <Link to="/tables">Tables</Link>
                    <Link to="/leaderboard">Leaderboard</Link>
                    <Link to="/profile/me">Profile</Link>
                    <Link to="/groups/me">My Groups</Link>
                </div>
                <div className="flex gap-6">
                    {(loggedIn && user) ? (
                        <div className="relative" ref={menuRef}> {/* Bug #1 & #2 fix: wraps both, provides relative context */}
                            <div
                                onClick={() => setIsOpen(!isOpen)}
                                className="flex items-center justify-center mr-2 text-black 
                            rounded-full w-12 h-12 cursor-pointer
                            bg-gradient-to-br from-[#e7d378] to-[#d1a90a] border-2 border-black"
                            >
                                <div className="font-bold text-2xl">{Array.from(user.name)[0]}</div>
                            </div>
                            {isOpen && (
                                <div className="absolute right-0 mt-2 w-40 bg-white border border-black 
                                            rounded-md shadow-lg z-10">
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left px-4 py-2 text-black hover:bg-gray-100 rounded-md"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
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