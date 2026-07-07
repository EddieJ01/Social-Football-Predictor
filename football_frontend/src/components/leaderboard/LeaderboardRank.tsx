import { Globe, Flag, UsersRound } from "lucide-react";

import Leaderboard from "./Leaderboard";
import { useState } from "react";

function LeaderboardRank() {
    const [scope, setScope] = useState(null);

    return (
        <>
            <div className="bg-background rounded-2xl flex flex-col p-4 m-4">
                <div className="font-bold text-xl mb-4">Leaderboard Rankings</div>
                <div className="flex items-center justify-evenly 
        bg-surface border border-border rounded-full 
        w-96">
                    <div
                        className="flex items-center cursor-pointer hover:bg-secondary rounded-full"
                        onClick={() => setScope("global")}
                    >
                        <Globe />
                        <div className="text-sm text-gray-300 font-extrabold p-4">
                            Global
                        </div>
                    </div>
                    <div
                        className="flex items-center cursor-pointer hover:bg-secondary rounded-full"
                        onClick={() => setScope("national")}
                    >
                        <Flag />
                        <div className="text-sm text-gray-300 font-extrabold p-4">National</div>
                    </div>
                    <div
                        className="flex items-center cursor-pointer hover:bg-secondary rounded-full"
                        onClick={() => setScope("leagues")}
                    >
                        <UsersRound />
                        <div className="text-sm text-gray-300 font-extrabold p-4">My Leagues</div>
                    </div>
                </div>
                
                <Leaderboard scope={scope} />
            </div>
        </>
    );
}

export default LeaderboardRank;