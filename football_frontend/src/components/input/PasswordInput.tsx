import { useState } from "react";
import { EyeOff, Eye } from "lucide-react";

interface PasswordInputProps {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string
}

function PasswordInput({
    value,
    onChange,
    placeholder = "Password",
}: PasswordInputProps) {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="relative w-full mb-2">
            <input
                className="w-full h-12 rounded-lg bg-surface border border-border text-white pl-2 text-sm focus:border-secondary outline-none"
                type={showPassword ? "text" : "password"}
                placeholder={placeholder}
                required
                value={value}
                onChange={onChange}
            />

            <button
                type="button"
                className="absolute right-3 top-6 -translate-y-1/2 text-gray-300"
                onClick={() => setShowPassword(!showPassword)}
            >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
        </div>
    );
}

export default PasswordInput;