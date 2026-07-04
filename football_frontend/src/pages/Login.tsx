import { useState } from 'react';
import { useNavigate } from 'react-router';
import {Eye, EyeOff} from 'lucide-react';
import axios from 'axios';

import './Login.css'

import NavBar from '../components/NavBar'
import { Link } from 'react-router';

function Login({ setTokenStatus}) {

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
        
        
        <div className="login-page">
            <div className="login-box-container">
                <div className="prompt-container">
                    <h3 className='login-prompt'>Login</h3>
                    <h4 className='to-get-started'>to get started</h4>
                </div>
                <form className="login-form" onSubmit={handleLoginAttempt}>
                    <input className="email-input" type="text" placeholder="name@email.com" onChange={(e) => {
                        setEmail(e.target.value);                       
                    }} />
                    <div className="password-wrapper">
                        <input 
                        className="form-input password-input" 
                        // 4. Dynamically change type based on state
                        type={showPassword ? "text" : "password"} 
                        placeholder="Password" 
                        required 
                        onChange={(e) => {
                            setPassword(e.target.value);
                        }}
                        />
                        <button 
                        type="button" /* Crucial: stops button from submitting the form */
                        className="password-toggle-btn" 
                        onClick={togglePasswordVisibility}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                        {/* 5. Dynamically change icon based on state */}
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                    

                    <a className="forgot-pword" href="">Forgot Password?</a>

                    <button className="submit-login">Continue</button>

                    <h6 className='new-user-prompt'>New User? <span><Link className='register-link' to="/register">Register</Link> </span></h6>
            
                </form>
            </div>
        </div>
        </>
        
    )
}

export default Login