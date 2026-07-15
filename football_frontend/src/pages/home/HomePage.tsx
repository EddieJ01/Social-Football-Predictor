import { Link } from "react-router";

function HomePage() {
    return (
        <div className="flex flex-col items-center justify-start h-[100vh]">
            <div className="mt-48 text-gray-300 font-bold text-5xl">
                Welcome to the Social Football Predictor.
            </div>


            <div className="
            reg-link mt-12 
            text-gray-300 
            font-bold 
            text-2xl"
            >Click here to
                <span className="
                        text-secondary 
                        cursor-pointer">
                    <Link
                        to="/login"
                    > login
                    </Link>
                </span>
            </div>


            <div className="
            reg-link mt-6 
            text-gray-300 
            font-bold 
            text-2xl"
            >Not registered? Sign up
                <span className="
                        text-secondary 
                        cursor-pointer">
                    <Link
                        to="/register"
                    > here
                    </Link>
                </span>
            </div>

        </div >
    )
}

export default HomePage;