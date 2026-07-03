import { useState } from 'react';
import {Eye, EyeOff} from 'lucide-react';

import './Login.css'

import NavBar from '../components/NavBar'
import { Link } from 'react-router';

function Login() {

    const [showPassword, setShowPassword] = useState(false);

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    }

    return (

        <>
        <NavBar />
        
        <div className="login-page">
            <div className="login-box-container">
                <div className="prompt-container">
                    <h3 className='login-prompt'>Login</h3>
                    <h4 className='to-get-started'>to get started</h4>
                </div>
                <div className="login-form">
                    <input className="email-input" type="text" placeholder="name@email.com" />
                    <div className="password-wrapper">
                        <input 
                        className="form-input password-input" 
                        // 4. Dynamically change type based on state
                        type={showPassword ? "text" : "password"} 
                        placeholder="Password" 
                        required 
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
            
                </div>
            </div>
        </div>
        </>
        
    )
}

export default Login