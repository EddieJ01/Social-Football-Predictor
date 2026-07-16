import { Link } from "react-router";
import About from "./About";

function HomePage({ currentUser }) {
    return (
        <div className="flex flex-col items-center justify-start ">
            <div className="mt-8 text-gray-300 font-bold text-lg md:text-5xl">
                Welcome to the Social Football Predictor.
            </div>
            {!currentUser && (
                <>
                    <div className="
                reg-link mt-8 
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
                reg-link mt-2 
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
                </>
            )}
            <div className="m-4 mt-8">
                <About />
            </div>
        </div >
    )
}

export default HomePage;