// This is a generic template for a login and registration form

interface AuthFormProps {
    title: string;
    subtitle: string;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
    children: React.ReactNode;
    footer: React.ReactNode;

}

function AuthForm({ title, subtitle, onSubmit, children, footer }: AuthFormProps) {
    return (
        <div className="flex justify-center items-center mt-10 mx-8">
            <div className="bg-background w-[400px] max-w-[420px] border border-border shadow-custom rounded-2xl p-8 ">
                <div className="flex flex-col mb-6">
                    <h3 className="text-white font-semibold text-2xl">{title}</h3>
                    <h4 className="text-gray-400 font-normal text-sm">{subtitle}</h4>
                </div>
                <form className="flex flex-col" onSubmit={onSubmit}>
                    {children}
                </form>
                {footer}
            </div>
        </div>
    );
}

export default AuthForm;