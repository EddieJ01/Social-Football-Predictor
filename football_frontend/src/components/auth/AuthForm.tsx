// This is a generic template for a login and registration form

function AuthFormContainer({ title, subtitle, onSubmit, children, footer }) {
    return (
        <div className="flex justify-center items-center p-5 mt-10">
            <div className="bg-background w-[400px] max-w-[420px] border border-border shadow-main_card rounded-2xl px-9 py-10">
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

export default AuthFormContainer;