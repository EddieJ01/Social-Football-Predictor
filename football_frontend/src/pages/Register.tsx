import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff } from 'lucide-react';
import './Register.css';
import NavBar from '../components/NavBar';
import { Link } from 'react-router';
import axios from 'axios';

function Register({setTokenStatus}) {
    const [showPassword, setShowPassword] = useState(false);
    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const [name, setName] = useState("");
    const [email, setEmail] = useState("")
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate();

    const handleRegisterForm = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

    
        try {
            
            const signUpResponse = await axios.post(
                "/api/users/",
                {
                    email: email,
                    name: name,
                    password: password,
                    username: username
                }
            );

            // Sign up successful, log user in and redirect to profile page
            const formData = new URLSearchParams();
            formData.append("username", email); //OAUTH2 expects a "username" parameter - which email is used for
            formData.append("password", password);
            

            const loginResponse = await axios.post(
                "api/users/token", // Match your exact backend route prefix!
                formData,
                { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
            );

            // Save the JWT token securely in the browser
            const token = loginResponse.data.access_token;
            localStorage.setItem("token", token);
            setTokenStatus(true);

            navigate("/profile")
            
            
        } catch (error: any) {
            console.error(error);
            const errorMsg = error.response?.data?.detail || "Invalid credentials";
            
        };

    };

    return (
        <>
        <div className="register-page">
            <div className="register-box-container">
                <div className="prompt-container">
                    <h3 className="register-prompt">Create Account</h3>
                    <h4 className="to-get-started">to get started</h4>
                </div>
                <form className="register-form" onSubmit={handleRegisterForm}>
                    <input 
                        className="form-input" 
                        type="text" 
                        placeholder="Full Name" 
                        onChange={(e) => setName(e.target.value)}
                    />
                    <input 
                        className="form-input" 
                        type="text" 
                        placeholder="Username" 
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <input 
                        className="form-input" 
                        type="text" 
                        placeholder="name@email.com" 
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <div className="password-wrapper">
                        <input
                        className="form-input password-input"
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        />
                        <button
                        type="button"
                        className="password-toggle-btn"
                        onClick={togglePasswordVisibility}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                    <div className="password-wrapper">
                        <input
                        className="form-input password-input"
                        type={showPassword ? "text" : "password"}
                        placeholder="Confirm Password"
                        required
                        />
                    </div>

                    <button className="submit-register">Create Account</button>
                    <h6 className="existing-user-prompt">
                        Already have an account? <span><Link className="login-link" to="/login">Login</Link></span>
                    </h6>
                </form>
            </div>
        </div>
        </>
    );
}
export default Register;