import { Link, useNavigate } from 'react-router';
import { useEffect, useRef, useState } from 'react';


import type { User } from '../../types/User';
import { Menu } from 'lucide-react';
import AuthLinks from './AuthLinks';
import ErrorMessageCard from '../error/ErrorMessageCard';

interface NavBarProps {
    currentUser: User | null,
    setCurrentUser: React.Dispatch<React.SetStateAction<User | null>>,
}

function NavBar({ currentUser, setCurrentUser }: NavBarProps) {


    const [hamburgerOpen, setHamburgerOpen] = useState(false);
    const [error, setError] = useState<string | null>(null);


    if (error) return <ErrorMessageCard message={error} />

    return (
        <>
            <nav className="bg-background border-">
                <div className="sticky mx-auto flex h-16 items-center justify-start p-4">
                    {/* Desktop layout */}
                    <div className="hidden md:flex items-center justify-between w-[100%] ">
                        <div className="flex gap-6">
                            <Link className="inline-block transition-all duration-200 hover:text-secondary hover:-translate-y-0.5" to="/"> Home</Link>
                            <Link className="inline-block transition-all duration-200 hover:text-secondary hover:-translate-y-0.5" to="/predictions">Your Predictions</Link>
                            <Link className="inline-block transition-all duration-200 hover:text-secondary hover:-translate-y-0.5" to="/tables">Tables</Link>
                            <Link className="inline-block transition-all duration-200 hover:text-secondary hover:-translate-y-0.5" to="/leaderboard">Leaderboard</Link>
                            <Link className="inline-block transition-all duration-200 hover:text-secondary hover:-translate-y-0.5" to="/profile/me">Profile</Link>
                            <Link className="inline-block transition-all duration-200 hover:text-secondary hover:-translate-y-0.5" to="/groups/me">My Groups</Link>
                        </div>
                        <AuthLinks currentUser={currentUser} setCurrentUser={setCurrentUser} />

                    </div>

                    {/* Mobile layout */}
                    <div className="fixed bg-background  left-0 right-0 z-50 md:hidden flex items-center justify-between w-[100%] p-4 ">
                        <div className="flex ">
                            <button onClick={() => setHamburgerOpen(!hamburgerOpen)}>
                                <Menu />
                            </button>
                        </div>
                        <AuthLinks currentUser={currentUser} setCurrentUser={setCurrentUser} />
                    </div>

                </div>
                {hamburgerOpen && (
                    <div className="md:hidden flex flex-col gap-4 p-4" onClick={() => setHamburgerOpen(!hamburgerOpen)}>
                        <Link to="/">Home</Link>
                        <Link to="/predictions">Your Predictions</Link>
                        <Link to="/tables">Tables</Link>
                        <Link to="/leaderboard">Leaderboard</Link>
                        <Link to="/profile/me">Profile</Link>
                        <Link to="/groups/me">My Groups</Link>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </div>
                )}
            </nav>
        </>
    );
}
export default NavBar;