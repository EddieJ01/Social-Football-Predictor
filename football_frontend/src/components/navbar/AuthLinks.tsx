import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import type { User } from "../../types/User";

interface AuthLinksProps {
    currentUser: User | null;
    setCurrentUser: React.Dispatch<React.SetStateAction<User | null>>;
}


function AuthLinks({ currentUser, setCurrentUser }: AuthLinksProps) {

    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const menuRef = useRef<HTMLDivElement>(null);

    const handleLogout = () => {
        console.log("clicked")
        setIsOpen(false);
        localStorage.removeItem("token");
        setCurrentUser(null);
        navigate('/');
    };

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, []);



    return (
        <div className="flex gap-6">
            {(currentUser) ? (
                <div className="relative" ref={menuRef}>
                    <div
                        onClick={() => setIsOpen(!isOpen)}
                        className="  p-6 
                        text-black 
                        flex items-center justify-center
                        rounded-full 
                        w-12 h-12 
                        cursor-pointer
                        bg-gradient-to-br from-[#e7d378] to-[#d1a90a] border-2 border-black"
                    >
                        <div className="font-bold text-2xl">{Array.from(currentUser.name)[0]}</div>
                    </div>
                    {isOpen && (
                        <div className="absolute right-0 mt-2 w-40 bg-white border border-black 
                                  rounded-md shadow-lg z-10 ">
                            <button
                                onClick={handleLogout}
                                className="w-full text-left px-4 py-2 text-black hover:bg-gray-100 rounded-md font-extrabold"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <div>
                    <Link className="inline-block transition-all duration-200 hover:text-secondary hover:-translate-y-0.5 mx-2 font-extrabold" to="/register">Create Account</Link>
                    <Link className="inline-block transition-all duration-200 hover:text-secondary hover:-translate-y-0.5 mx-2 font-extrabold" to="/login">Login</Link>
                </div>
            )}
        </div>
    )
}

export default AuthLinks;