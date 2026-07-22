interface FormInputProps {
    type?: string;
    placeholder: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean
}


function FormInput({ type = "text", placeholder, onChange, required = false }: FormInputProps) {
    return (
        <input
            className="w-full h-12 mb-4 rounded-lg bg-surface border border-border text-white pl-2 text-sm focus:border-secondary outline-none"
            type={type}
            placeholder={placeholder}
            required={required}
            onChange={onChange}
        />
    );
}

export default FormInput