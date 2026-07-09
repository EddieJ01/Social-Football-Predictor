import { Globe, Flag, UsersRound } from "lucide-react";

import Leaderboard from "./Leaderboard";
import { useEffect, useState } from "react";
import type { Group } from "../../types/Groups";
import axios from "axios";
function LeaderboardRank() {
    const [scope, setScope] = useState<"global" | "national" | "leagues" | null>(null);
    const [userGroups, setUserGroups] = useState<Group[]>([]);
    const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [leaderboardData, setLeaderboardData] = useState(null);
    const [leaderboardLoading, setLeaderboardLoading] = useState(false);

    async function fetchUserGroups() {
        const token = localStorage.getItem("token");
        try {
            const response = await axios.get("/api/groups/me", {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUserGroups(response.data);
        } catch (err) {
            console.log("Request error");
        }
    }

    async function fetchLeaderboard() {
        if (!scope) return;
        if (scope === "leagues" && !selectedGroupId) return;

        const token = localStorage.getItem("token");
        setLeaderboardLoading(true);
        try {
            let url = "";
            if (scope === "global") url = "/api/leaderboard/global";
            if (scope === "national") url = "/api/leaderboard/national";
            if (scope === "leagues") url = `/api/leaderboard/group/${selectedGroupId}`;

            const response = await axios.get(url, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setLeaderboardData(response.data);
        } catch (err) {
            console.log("Request error");
        } finally {
            setLeaderboardLoading(false);
        }
    }

    useEffect(() => {
        fetchUserGroups();
    }, []);

    useEffect(() => {
        fetchLeaderboard();
    }, [scope, selectedGroupId]);

    return (
        <>
            <div className="flex flex-col p-6 mt-4 items-center bg-surface border border-border shadow-custom  rounded-2xl ">
                <div className="font-bold text-xl mb-4">Leaderboard Rankings</div>
                <div className="flex items-center justify-evenly bg-surface border border-border rounded-full w-96">
                    <div
                        className="flex items-center cursor-pointer hover:bg-secondary hover:text-black rounded-full"
                        onClick={() => setScope("global")}
                    >
                        <Globe />
                        <div className="text-sm text-gray-300 font-extrabold p-4 hover:text-black">Global</div>
                    </div>
                    <div
                        className="flex items-center cursor-pointer hover:bg-secondary hover:text-black rounded-full"
                        onClick={() => setScope("national")}
                    >
                        <Flag />
                        <div className="text-sm text-gray-300 font-extrabold p-4 hover:text-black">National</div>
                    </div>
                    <div
                        className="flex items-center cursor-pointer hover:bg-secondary hover:text-black rounded-full relative"
                        onClick={() => {
                            setScope("leagues");
                            setDropdownOpen((prev) => !prev);
                        }}
                    >
                        <UsersRound />
                        <div className="text-sm text-gray-300 font-extrabold p-4 hover:text-black">My Leagues</div>

                        {dropdownOpen && (
                            <div className="absolute top-full left-0 bg-surface border border-border rounded-xl mt-1 z-10 w-48">
                                {userGroups.map((g) => (
                                    <div
                                        key={g.id}
                                        className="p-2 hover:bg-secondary hover:text-black cursor-pointer"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedGroupId(g.id);
                                            setDropdownOpen(false);
                                        }}
                                    >
                                        {g.name}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {leaderboardLoading && <div>Loading leaderboard...</div>}
                {!leaderboardLoading && leaderboardData && (
                    <Leaderboard scope={scope} group={leaderboardData} groupStats={null} />
                )}
            </div>
        </>
    );
}
export default LeaderboardRank;