import { useState } from "react";
import { EyeOff, Eye } from "lucide-react";

function PasswordInput({ value, onChange, placeholder = "Password" }) {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="relative w-full mb-2">
            <input
                className="w-full h-12 mb-4 rounded-lg bg-surface border border-border text-white pl-2 text-sm focus:border-secondary outline-none"
                type={showPassword ? "text" : "password"}
                placeholder={placeholder}
                required
                value={value}
                onChange={onChange}
            />
            <button
                type="button"
                className="absolute right-3 top-2/4 -translate-y-1/2 bg-none p-0 text-gray-300 cursor-pointer flex items-center"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
            >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
        </div>
    );
}

export default PasswordInput;