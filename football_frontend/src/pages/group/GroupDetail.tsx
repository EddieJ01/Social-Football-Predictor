import { useEffect, useState } from "react";
import { useParams } from "react-router";

import type { Group } from "../../types/Groups";
import type { Leaderboard } from "../../types/Leaderboard";

import LeaderboardComponent from "../../components/leaderboard/LeaderboardComponent";

import { sortByPoints } from "../../utils/leaderboard";
import { getGroup } from "../../api/groupService";
import { getGroupLeaderboard } from "../../api/leaderboardService";
import LoadingScreen from "../../components/ux/LoadingScreen";
import ErrorMessageCard from "../../components/error/ErrorMessageCard";

function GroupDetail() {

    const { id } = useParams<{ id: string }>()
    const [group, setGroup] = useState<Group | null>(null)

    const [groupLoading, setGroupLoading] = useState(true);
    const [leaderboardLoading, setLeaderboardLoading] = useState(true);

    const [leaderboardData, setLeaderboardData] = useState<Leaderboard[] | null>(null);

    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        if (id) {
            const groupId = parseInt(id)
            getGroup(groupId)
                .then((group) => {
                    setGroup(group)
                }).catch((err: Error) => {
                    setError(err.message)
                }).finally(() => {
                    setGroupLoading(false)
                })
            getGroupLeaderboard(groupId)
                .then((standings) => {
                    setLeaderboardData(standings)
                }).catch((err: Error) => {
                    setError(err.message)
                }).finally(() => {
                    setLeaderboardLoading(false)
                })
        }
    }, [])


    const loading = groupLoading || leaderboardLoading;

    const leaderboard = group ? sortByPoints(group.members) : [];
    const leader = leaderboard[0] ?? null;

    if (loading) return <LoadingScreen />
    if (error) return <ErrorMessageCard message={error} />


    return (
        <>
            {!loading && group && (
                <>
                    <div className="">Group: {group.name} </div>
                    <div className="creator">Created by: {group.creator.name}</div>
                    <div>Number of Members: {group.members.length}</div>
                    <div className="leader">Leader: {leader?.username ?? "No members yet"}</div>
                    <div className="date-createed">Created: (date)</div>

                    <LeaderboardComponent leaderboardStats={leaderboardData} />
                </>
            )}
            {!loading && !group && (
                <div className="">Group not found.</div>
            )}
        </>
    )
}

export default GroupDetail;