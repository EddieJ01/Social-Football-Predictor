import { Link, useNavigate } from 'react-router';
import { useEffect, useRef, useState } from 'react';


import type { User } from '../../types/User';
import { Menu, Volleyball } from 'lucide-react';
import AuthLinks from './AuthLinks';
import ErrorMessageCard from '../error/ErrorMessageCard';

interface NavBarProps {
    currentUser: User | null,
    setCurrentUser: React.Dispatch<React.SetStateAction<User | null>>,
}

function NavBar({ currentUser, setCurrentUser }: NavBarProps) {

    const navigate = useNavigate();
    const [hamburgerOpen, setHamburgerOpen] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleLogout = () => {
        console.log("clicked")
        localStorage.removeItem("token");
        setCurrentUser(null);
        navigate('/');
    };


    if (error) return <ErrorMessageCard message={error} />

    return (
        <>
            <nav className="bg-background border-">
                <div className="sticky mx-auto flex h-16 items-center justify-start p-4">
                    {/* Desktop layout */}
                    <div className="hidden md:flex items-center justify-between w-[100%] ">
                        <div className="flex gap-6">
                            <Link className='inline-block transition-all duration-200 hover:text-secondary hover:-translate-y-0.5' to="/" >
                                <div className='flex hover:text-secondary cursor-pointer'>
                                    <Volleyball color="#ffd000" />
                                    <div className="font-extrabold ml-1">ScoreClub</div>
                                </div>
                            </Link>
                            {/* <Link className="inline-block transition-all duration-200 hover:text-secondary hover:-translate-y-0.5" to="/"> Home</Link> */}
                            <Link className="inline-block transition-all duration-200 hover:text-secondary hover:-translate-y-0.5 font-extrabold" to="/predictions">Your Predictions</Link>
                            <Link className="inline-block transition-all duration-200 hover:text-secondary hover:-translate-y-0.5 font-extrabold" to="/tables">Tables</Link>
                            <Link className="inline-block transition-all duration-200 hover:text-secondary hover:-translate-y-0.5 font-extrabold" to="/leaderboard">Leaderboard</Link>
                            <Link className="inline-block transition-all duration-200 hover:text-secondary hover:-translate-y-0.5 font-extrabold" to="/profile/me">Profile</Link>
                            <Link className="inline-block transition-all duration-200 hover:text-secondary hover:-translate-y-0.5 font-extrabold" to="/groups/me">My Groups</Link>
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

                </div >
                {hamburgerOpen && (
                    <div className="md:hidden flex flex-col gap-4 px-4 py-2" onClick={() => setHamburgerOpen(!hamburgerOpen)}>
                        <Link to="/">Home</Link>
                        <Link to="/predictions">Your Predictions</Link>
                        <Link to="/tables">Tables</Link>
                        <Link to="/leaderboard">Leaderboard</Link>
                        <Link to="/profile/me">Profile</Link>
                        <Link to="/groups/me">My Groups</Link>

                        {currentUser && (
                            <button className='text-left text-secondary' onClick={handleLogout}>Logout</button>
                        )}
                    </div>
                )
                }
            </nav >
        </>
    );
}
export default NavBar;