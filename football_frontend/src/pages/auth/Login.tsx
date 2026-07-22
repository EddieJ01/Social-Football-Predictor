import { useState } from 'react';
import { useNavigate } from 'react-router';




import { Link } from 'react-router';
import AuthForm from '../../components/auth/AuthForm';
import FormInput from '../../components/input/FormInput';
import PasswordInput from '../../components/input/PasswordInput';
import { loginUser } from '../../api/userService';
import type { User } from '../../types/User';

interface LoginProps {
    setCurrentUser: React.Dispatch<React.SetStateAction<User | null>>;
}

function Login({ setCurrentUser }: LoginProps) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleLoginAttempt = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new URLSearchParams();
        formData.append("username", email);
        formData.append("password", password);

        try {
            const response = await loginUser(formData);
            const token = response.access_token;
            localStorage.setItem("token", token);
            setCurrentUser(response.user);
            navigate('/profile/me');
        } catch (err) {
            setCurrentUser(null)
            setError((err as Error).message);

        }
    }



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
            {
                error && (
                    <div className="flex justify-center text-center my-4 text-red-500">
                        Incorrect Email or password
                    </div>
                )

            }
            <FormInput
                type="text"
                placeholder="name@email.com"
                onChange={(e) => setEmail(e.target.value)}
            />
            <PasswordInput
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <a className="self-end text-gray-300 text-sm mb-5 hover:text-secondary" href="" onClick={() => { navigate('/forgot-password') }}>
                Forgot Password?
            </a>
            <button className="w-full h-12 bg-secondary cursor-pointer rounded-lg font-semibold shadow-main_card text-black">
                Continue
            </button>

        </AuthForm>
    );

}

export default Login