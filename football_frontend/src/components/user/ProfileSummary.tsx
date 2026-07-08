import { Trophy } from "lucide-react";
import type { User } from "../../types/User";


interface ProfileSummaryProps {
    user: User
}

function ProfileSummary({ user }: ProfileSummaryProps) {
    console.log(user.name)

    return (
        <>
            <div className="flex items-center justify-between points-summary 
            bg-background rounded-2xl p-4 m-8 w-3/5">
                <div className="flex items-center">
                    <div className="flex items-center justify-center mr-2  text-black 
                    rounded-full w-16 h-16
                    bg-gradient-to-br from-[#e7d378] to-[#d1a90a] border-2 border-black">
                        <div className="font-bold text-2xl">{Array.from(user.name)[0]} </div> {/*First letter of name*/}
                    </div>
                    <div className="ml-2 text-lg text-gray-300">{user.name}</div>
                </div>
                <div className="points-container">
                    <div className="flex justify-between">
                        <Trophy color="#FFD000" className="m-2" />
                        <div className="text-[#FFD000] m-2">{user.points}</div>
                        <div className="m-2 text-gray-300 font-extrabold">PTS</div>    
                    </div>
                    <div className="flex justify-center bg-background rounded-2xl
                    border-border border mt-2 pt-1 pb-1">
                        <div className="text-gray-300 font-extrabold">ROOKIE (CREATE TODO)</div>
                    </div>
                </div>                
            </div>
        </>
    )
}

export default ProfileSummary;