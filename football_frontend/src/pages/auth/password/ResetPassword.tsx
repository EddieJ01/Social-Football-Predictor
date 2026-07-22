import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import AuthForm from "../../../components/auth/AuthForm";
import PasswordInput from "../../../components/input/PasswordInput";
import ErrorMessageCard from "../../../components/error/ErrorMessageCard";

function ResetPassword() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token"); // step 3

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);

        if (newPassword !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        const response = await fetch("/api/users/reset-password", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                token: token,              // from the URL
                new_password: newPassword, // from the form input
            }),
        });

        if (response.ok) {
            setSuccess(true);
        } else {
            const data = await response.json();
            setError(data.detail || "Something went wrong.");
        }
    };

    if (error) return <ErrorMessageCard message="Unexpected Error" />

    if (success) {
        return (
            <div className="flex flex-col justify-center items-center mt-2.5">
                <p className="text-primary text-3xl mt-20">Password Reset</p>
                <p className="text-secondary text-3xl my-2 cursor-pointer" onClick={() => navigate("/login")}>Log in now</p>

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
                <PasswordInput
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                />
                <PasswordInput
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <button className="w-full h-12 bg-secondary cursor-pointer rounded-lg font-semibold shadow-main_card text-black">
                    Reset Password
                </button>
            </AuthForm>
        </>

    );
}

export default ResetPassword;