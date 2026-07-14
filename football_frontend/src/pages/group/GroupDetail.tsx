import { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";

import type { Group } from "../../types/Groups";
import type { UserStats } from "../../types/Stats";

import Leaderboard from "../../components/leaderboard/LeaderboardComponent";

import { sortByPoints } from "../../utils/leaderboard";

function GroupDetail() {

    const { id } = useParams<{ id: string }>()
    const [group, setGroup] = useState<Group | null>(null)
    const [groupStats, setGroupStats] = useState<UserStats[]>([])

    const [groupLoading, setGroupLoading] = useState(true);
    const [leaderboardLoading, setLeaderboardLoading] = useState(false);

    const [leaderboardData, setLeaderboardData] = useState(null);


    // axios get request to get all data for specific group
    async function fetchGroup() {
        const token = localStorage.getItem("token");
        try {
            const response = await axios.get(
                `/api/groups/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            )
            setGroup(response.data);
        } catch (err) {
            console.log("Request error")
        } finally {
            setGroupLoading(false);
        }
    }

    async function fetchLeaderboard() {

        const token = localStorage.getItem("token");
        setLeaderboardLoading(true);
        try {
            const url = `/api/leaderboard/group/${id}`;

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
        fetchGroup();
        fetchLeaderboard();
    }, [])


    const loading = groupLoading || leaderboardLoading;

    const leaderboard = group ? sortByPoints(group.members) : [];
    const leader = leaderboard[0] ?? null;

    return (
        <>
            {!loading && group && (
                <>
                    <div className="">Group: {group.name} </div>
                    <div className="creator">Created by: {group.creator.name}</div>
                    <div>Number of Members: {group.members.length}</div>
                    <div className="leader">Leader: {leader?.username ?? "No members yet"}</div>
                    <div className="date-createed">Created: (date)</div>

                    <Leaderboard leaderboardStats={leaderboardData} />
                </>
            )}
            {!loading && !group && (
                <div className="">Group not found.</div>
            )}
        </>
    )
}

export default GroupDetail;