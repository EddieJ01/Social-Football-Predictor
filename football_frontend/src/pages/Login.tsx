import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff } from 'lucide-react';
import axios from 'axios';

import './Login.css'

import NavBar from '../components/NavBar'
import { Link } from 'react-router';

function Login({ setTokenStatus }) {

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    }

    const handleLoginAttempt = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const formData = new URLSearchParams();
            formData.append("username", email);
            formData.append("password", password);

            const response = await axios.post(
                "api/users/token", // Match your exact backend route prefix!
                formData,
                { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
            );

            // Save the JWT token securely in the browser
            const token = response.data.access_token;
            localStorage.setItem("token", token);

            setTokenStatus(true);
            navigate('/profile');

        } catch (error: any) {
            console.error(error);
            const errorMsg = error.response?.data?.detail || "Invalid credentials";
            setTokenStatus(false);
        }
    };

    return (

        <>
            <div className="flex justify-center items-center p-5 mt-10">
                <div className="bg-background w-[400px] max-w-[420px] border border-border shadow-main_card rounded-2xl px-9 py-10">
                    <div className="flex flex-col mb-6">
                        <h3 className='text-white font-semibold text-2xl'>Login</h3>
                        <h4 className='text-gray-400 font-normal text-sm'>to get started</h4>
                    </div>
                    <form className="flex flex-col" onSubmit={handleLoginAttempt}>
                        <input 
                            className="w-full h-12 mb-4 rounded-lg bg-surface border border:border text-gray-400 pl-2 text-sm focus:border-secondary outline-none" 
                            type="text" 
                            placeholder="name@email.com" 
                            onChange={(e) => {setEmail(e.target.value);}} 
                        />
                        <div className="relative w-full mb-2 ">
                            <input
                                className="w-full h-12 mb-4 rounded-lg bg-surface border border-border text-gray-400 pl-2 text-sm focus:border-secondary outline-none"
                                type={showPassword ? "text" : "password"}
                                placeholder="Password"
                                required
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                }}
                            />
                            <button
                                type="button"
                                className="absolute right-3 top-2/4 -translate-y-1/2 bg-none p-0 text-gray-300 cursor-pointer flex items-center"
                                onClick={togglePasswordVisibility}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>


                        <a className="self-end text-gray-300 text-sm mb-5 hover:text-secondary" href="">Forgot Password?</a>

                        <button className="w-full h-12 bg-secondary cursor-pointer rounded-lg font-semibold shadow-main_card text-black">Continue</button>

                        <h6 className='text-center text-gray-300 text-sm mt-5 font-normal'>New User? <span><Link className='font-bold text-secondary text-sm' to="/register">Register</Link> </span></h6>

                    </form>
                </div>
            </div>
        </>

    )
}

export default Login