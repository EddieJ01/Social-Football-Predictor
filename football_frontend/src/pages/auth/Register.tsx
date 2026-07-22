import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router';

import AuthForm from '../../components/auth/AuthForm';
import FormInput from '../../components/input/FormInput';
import PasswordInput from '../../components/input/PasswordInput';
import CountrySelect from '../../components/auth/CountrySelect';
import { loginUser, registerUser } from '../../api/userService';
import type { RegisterUser, User } from '../../types/User';
import ErrorMessageCard from '../../components/error/ErrorMessageCard';
import PasswordRequirements from '../../components/auth/Requirement';


interface RegisterProps {
    setCurrentUser: React.Dispatch<React.SetStateAction<User | null>>;
}


function Register({ setCurrentUser }: RegisterProps) {


    const [name, setName] = useState("");
    const [email, setEmail] = useState("")
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [countryCode, setCountryCode] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("")

    const [error, setError] = useState<string | null>(null);


    const navigate = useNavigate();

    const handleRegisterForm = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const payload: RegisterUser = {
            email: email,
            name: name,
            password: password,
            username: username,
            country_code: countryCode
        }
        try {

            await registerUser(payload);

            // Sign up successful, log user in and redirect to profile page
            const formData = new URLSearchParams();
            formData.append("username", email); //OAUTH2 expects a "username" parameter - which email is used for
            formData.append("password", password);

            try {
                const response = await loginUser(formData);
                const token = response.access_token;
                localStorage.setItem("token", token);
                setCurrentUser(response.user);
                navigate('/profile/me');
            } catch (err) {
                setError((err as Error).message);
                setCurrentUser(null)
            }
        } catch (err) {
            setError((err as Error).message)
            setCurrentUser(null);
        }
    }

    if (error) return <ErrorMessageCard message={error} />


    return (
        <>
            <AuthForm
                title="Create Account"
                subtitle="To get started"
                onSubmit={handleRegisterForm}
                footer={
                    <h6 className="text-center text-gray-300 text-sm mt-5 font-normal">
                        Already have an account?{" "}
                        <Link className="font-bold text-secondary text-sm" to="/login">
                            Login
                        </Link>
                    </h6>
                }
            >
                <FormInput
                    type="text"
                    placeholder="Full Name"
                    onChange={(e) => setName(e.target.value)}
                />
                <FormInput
                    type="text"
                    placeholder="Username"
                    onChange={(e) => setUsername(e.target.value)}
                />
                <CountrySelect
                    value={countryCode} onChange={(code) => {
                        setCountryCode(code);
                    }}
                />

                <FormInput
                    type="text"
                    placeholder="name@email.com"
                    onChange={(e) => setEmail(e.target.value)}
                />
                <PasswordInput
                    value={password}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                />
                <PasswordRequirements password={password} />
                <PasswordInput
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder='Confirm Password'
                />
                <a className="self-end text-gray-300 text-sm mb-5 hover:text-secondary" href="">
                    Forgot Password?
                </a>
                <button className="w-full h-12 bg-secondary cursor-pointer rounded-lg font-semibold shadow-main_card text-black">
                    Continue
                </button>
            </AuthForm>


        </>
    );
}
export default Register;