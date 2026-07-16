interface ErrorMessageProps {
    message: string
}

function ErrorMessageCard({ message }: ErrorMessageProps) {
    return (
        <div className="flex justify-center mt-32 h-[100vh]">
            <div className=" flex
            items-center
            text-center
            bg-background 
            border 
            border-border
            w-64
            h-64
            p-12
            rounded-2xl">
                <div>{message}</div>
            </div>

        </div>
    )
}

export default ErrorMessageCard;