import { Trophy } from "lucide-react";
import type { User } from "../../types/User";


interface ProfileSummaryProps {
    user: User
}

function ProfileSummary({ user }: ProfileSummaryProps) {
    console.log(user.name)

    return (
        <>
            <div className="flex justify-between points-summary 
            bg-background rounded-2xl p-4 my-8 mx-32">
                <div className="flex items-center">
                    <div className="flex items-center justify-center mr-2  text-black 
                    rounded-full w-16 h-16
                    bg-gradient-to-br from-[#e7d378] to-[#d1a90a] border-2 border-black">
                        <div className="font-bold text-2xl">{Array.from(user.name)[0]} </div> {/*First letter of name*/}
                    </div>
                    <div className="flex flex-col items-center">
                        <div className="ml-2 text-lg text-gray-300 font-extrabold">{user.name}</div>
                        <div className="flex justify-center ml-1 bg-background rounded-2xl
                        border-border border mt-2 py-1 px-2">
                            <div className=" text-gray-300 text-xs font-extrabold">ROOKIE</div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col">
                    <div className="flex justify-end">
                        <Trophy color="#FFD000" className="m-2 mr-4" />
                        <div className="text-[#FFD000] mr-2 mt-2">{user.points}</div>
                        <div className="mt-2 text-gray-300 font-extrabold">PTS</div>    
                    </div>
                    <div className="mt-2 text-gray-300 font-extrabold">Group Rank: 1</div>

                </div>
            </div>
        </>
    )
}

export default ProfileSummary;