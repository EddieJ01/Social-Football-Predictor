import { Trophy } from "lucide-react";
import type { User } from "../../types/User";
import LoadingScreen from "../ux/LoadingScreen";


interface ProfileSummaryProps {
    user: User
}

function ProfileSummary({ user }: ProfileSummaryProps) {

    if (!user) return <LoadingScreen />
    return (
        <>
            <div className="flex 
            flex-col md:flex-row 
            justify-between 
            items-center
            points-summary 
            bg-surface border border-border 
            shadow-custom  
            rounded-2xl 
            p-2 md:p-4 
            my-8 md:mx-32
            w-[100%]
            ">

                <div className="flex p-2 items-center">
                    <div className="flex 
                    items-center justify-center 
                    mr-2  
                    text-black 
                    rounded-full 
                    w-8 md:w-16 
                    h-8 md:h-16
                    bg-gradient-to-br 
                    from-[#e7d378] to-[#d1a90a] 
                    border-border border-black">
                        <div className="font-bold text-sm md:text-2xl">{Array.from(user.name)[0]} </div> {/*First letter of name*/}
                    </div>

                    <div className="flex flex-col items-center">
                        <div className="text-4xl text-secondary font-extrabold">{(user.name).toUpperCase()}</div>
                    </div>
                </div>

                <div className="flex flex-col justify-end items-center">
                    <div className="flex items-center">
                        <div className="text-[#FFD000] text-4xl font-extrabold mt-2 mr-3 ">{user.points}</div>
                        <div className="mt-2 text-gray-300 font-extrabold">PTS</div>

                    </div>

                    <div className="flex 
                    justify-center 
                    ml-1 bg-background rounded-2xl
                    border-border border mt-2 py-1 px-2">
                        <div className=" text-gray-300 text-xs font-extrabold">ROOKIE</div>
                    </div>

                </div>

            </div >
        </>
    )
}

export default ProfileSummary;