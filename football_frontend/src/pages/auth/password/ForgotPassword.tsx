import { useState } from "react";
import AuthForm from "../../../components/auth/AuthForm";
import FormInput from "../../../components/input/FormInput";
import { useNavigate } from "react-router";



function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        await fetch("/api/users/forgot-password", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        });

        setSubmitted(true);
    };

    if (submitted) {

        return (
            <div className="flex flex-col justify-center items-center mt-2.5">
                <p className="text-primary text-3xl my-20">Reset link sent.</p>
                <p className="text-primary text-xl">Email not received? <span className="text-secondary text-xl cursor-pointer" onClick={() => setSubmitted(false)}>Check Email spelling</span></p>

            </div>
        )
    }

    return (
        <>
            <AuthForm
                title="Reset Password"
                subtitle="Enter email to reset"
                onSubmit={handleSubmit}
                footer={""}
            >
                <FormInput
                    type="text"
                    placeholder="name@email.com"
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button className="w-full h-12 bg-secondary cursor-pointer rounded-lg font-semibold shadow-main_card text-black">
                    Send Reset Link
                </button>
            </AuthForm>
        </>

    );
}

export default ForgotPassword;