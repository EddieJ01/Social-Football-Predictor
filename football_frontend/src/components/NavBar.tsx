import { Link, useNavigate } from 'react-router';
import { useEffect, useRef, useState } from 'react';

import { getCurrentUser } from '../api/userService';

import type { User } from '../types/User';
import LoadingScreen from './ux/LoadingScreen';


function NavBar(
    {
        loggedIn,
        setTokenStatus,
    }
        :
        {
            loggedIn: boolean,
            setTokenStatus: React.Dispatch<React.SetStateAction<boolean>>,
        }) {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [error, setError] = useState<string | null>(null);

    const menuRef = useRef<HTMLDivElement>(null);
    const [userLoading, setUserLoading] = useState(true);

    useEffect(() => {
        if (loggedIn) {
            getCurrentUser()
                .then((user) => {
                    setCurrentUser(user)
                }).catch((err: Error) => {
                    setError(err.message)
                }).finally(() => {
                    setUserLoading(false)
                })
        }
    }, [])

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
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

    if (error) return <div>{error}</div>
    if (userLoading && loggedIn) return <LoadingScreen />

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

                    {(loggedIn && currentUser) ? (
                        <div className="relative" ref={menuRef}>
                            <div
                                onClick={() => setIsOpen(!isOpen)}
                                className="flex items-center justify-center mr-2 text-black 
                            rounded-full w-12 h-12 cursor-pointer
                            bg-gradient-to-br from-[#e7d378] to-[#d1a90a] border-2 border-black"
                            >
                                <div className="font-bold text-2xl">{Array.from(currentUser.name)[0]}</div>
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