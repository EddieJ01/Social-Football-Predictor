import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Eye, EyeOff } from 'lucide-react';
import axios from 'axios';



import { Link } from 'react-router';
import AuthForm from '../../components/auth/AuthForm';
import FormInput from '../../components/input/FormInput';
import PasswordInput from '../../components/input/PasswordInput';

function Login({ setTokenStatus, setCurrentUser }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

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
            
            setCurrentUser(response.data.user);
            navigate('/profile');

        } catch (error: any) {
            console.error(error);
            const errorMsg = error.response?.data?.detail || "Invalid credentials";
            setTokenStatus(false);
        }
    };

    return (
        <AuthForm
            title="Login"
            subtitle="to get started"
            onSubmit={handleLoginAttempt}
            footer={
                <h6 className="text-center text-gray-300 text-sm mt-5 font-normal">
                    New User?{" "}
                    <Link className="font-bold text-secondary text-sm" to="/register">
                        Register
                    </Link>
                </h6>
            }
        >
            <FormInput
                type="text"
                placeholder="name@email.com"
                onChange={(e) => setEmail(e.target.value)}
            />
            <PasswordInput
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <a className="self-end text-gray-300 text-sm mb-5 hover:text-secondary" href="">
                Forgot Password?
            </a>
            <button className="w-full h-12 bg-secondary cursor-pointer rounded-lg font-semibold shadow-main_card text-black">
                Continue
            </button>
        </AuthForm>
    );

}

export default Login