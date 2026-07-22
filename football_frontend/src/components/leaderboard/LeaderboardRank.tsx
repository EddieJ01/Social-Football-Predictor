import { Globe, Flag, UsersRound } from "lucide-react";
import { useEffect, useState } from "react";

import type { Group } from "../../types/Groups";
import type { Leaderboard } from "../../types/Leaderboard";

import { getCurrentUserGroups } from "../../api/groupService";
import { getGlobalLeaderboard, getGroupLeaderboard, getNationalLeaderboard } from "../../api/leaderboardService";

import LeaderboardComponent from "./LeaderboardComponent";
import LoadingScreen from "../ux/LoadingScreen";
import PositionSummary from "../user/position/PositionSummary";
import ErrorMessageCard from "../error/ErrorMessageCard";

function LeaderboardRank() {

    const [scope, setScope] = useState<"global" | "national" | "group" | null>(null);

    const [userGroups, setUserGroups] = useState<Group[]>([]);
    const [leaderboardData, setLeaderboardData] = useState<Leaderboard[] | null>(null);
    const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const [leaderboardLoading, setLeaderboardLoading] = useState(true);
    const [userGroupsLoading, setUserGroupsLoading] = useState(true);

    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        getCurrentUserGroups()
            .then((groups) => {
                setUserGroups(groups)
            }).catch((err: Error) => {
                setError(err.message);
            }).finally(() => {
                setUserGroupsLoading(false)
            })
    }, []);

    useEffect(() => {
        const fetchData = async (): Promise<Leaderboard[] | undefined> => {
            switch (scope) {
                case "global":
                    return await getGlobalLeaderboard();
                case "national":
                    return await getNationalLeaderboard();
                case "group":
                    if (selectedGroupId) {
                        return await getGroupLeaderboard(selectedGroupId);
                    }
                    return undefined;
                case null:
                    // no scope selected yet; do nothing
                    return undefined;
            }
        };
        fetchData()
            .then((leaderboard) => {
                setLeaderboardData(leaderboard ?? null);
            })
            .catch((err: Error) => {
                setError(err.message);
            })
            .finally(() => {
                setLeaderboardLoading(false);
            });
    }, [scope, selectedGroupId]);


    const loading = leaderboardLoading || userGroupsLoading;

    if (error) return <ErrorMessageCard message="You must be signed in to view this leaderboard" />
    if (loading) return <LoadingScreen />

    return (
        <>
            <div className="flex flex-col p-6 mt-4 items-center bg-surface border border-border shadow-custom  rounded-2xl ">
                <div className="font-bold text-2xl mb-4">{scope} rankings</div>
                <PositionSummary scope={scope} group_id={selectedGroupId} />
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
                            setScope("group");
                            setDropdownOpen((prev) => !prev);
                        }}
                    >
                        <UsersRound />
                        <div className="text-sm text-gray-300 font-extrabold p-4 hover:text-black">My Groups</div>

                        {dropdownOpen && (
                            <div className="absolute top-full left-0 bg-surface border border-border rounded-xl mt-1 z-10 w-48 text-white">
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
                    <LeaderboardComponent leaderboardStats={leaderboardData} />
                )}
            </div>
        </>
    );
}
export default LeaderboardRank;