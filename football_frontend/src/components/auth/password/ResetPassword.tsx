import { useState } from "react";
import { useSearchParams } from "react-router";

function ResetPassword() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token"); // step 3

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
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

    if (success) {
        return <p>Password updated. You can now log in.</p>;
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>
                New password:
                <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}

                    required
                />
            </label>
            <label>
                Confirm password:
                <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}

                    required
                />
            </label>
            {error && <p style={{ color: "red" }}>{error}</p>}
            <button type="submit">Reset Password</button>
        </form>
    );
}

export default ResetPassword;