import { Check, X } from "lucide-react";
import { getPasswordRequirements } from "../../utils/authValidation";

function Requirement({
    met,
    children,
}: {
    met: boolean;
    children: React.ReactNode;
}) {
    return (
        <div
            className={`flex items-center gap-2 text-sm transition-colors ${met ? "text-green-400" : "text-gray-400"
                }`}
        >
            {met ? <Check size={16} /> : <X size={16} />}
            <span>{children}</span>
        </div>
    );
}

export default function PasswordRequirements({
    password,
}: {
    password: string;
}) {
    const rules = getPasswordRequirements(password);

    return (
        <div className="mb-4 mt-1 space-y-1">
            <Requirement met={rules.length}>
                At least 8 characters
            </Requirement>

            <Requirement met={rules.uppercase}>
                One uppercase letter
            </Requirement>

            <Requirement met={rules.lowercase}>
                One lowercase letter
            </Requirement>

            <Requirement met={rules.number}>
                One number
            </Requirement>

            <Requirement met={rules.special}>
                One special character
            </Requirement>
        </div>
    );
}