import { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";

import type { Group } from "../../types/Groups";
import type{ UserStats } from "../../types/Stats";

import Leaderboard from "../../components/leaderboard/Leaderboard";

import { sortByPoints } from "../../utils/leaderboard";

function GroupDetail() {
   
    const { id } = useParams<{id: string }>()
    const [group, setGroup] = useState<Group | null>(null)
    const [groupStats, setGroupStats] = useState<UserStats[]>([])

    const [groupLoading, setGroupLoading] = useState(true);
    const [statsLoading, setStatsLoading] = useState(true);

 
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
        } catch(err) {
            console.log("Request error")
        } finally {
            setGroupLoading(false);
        }
    }

    async function fetchGroupStats() {
        const token = localStorage.getItem("token");
        try {
            const response = await axios.get(
                `/api/stats/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
                
            )
            
            setGroupStats(response.data);
        } catch(err) {
            console.log("Request error")
        } finally {
            setStatsLoading(false);
        }
    }

    useEffect(() => {
        fetchGroup();
        fetchGroupStats();
    }, [])


    const loading = groupLoading || statsLoading;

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

                    <Leaderboard scope={"group"} group={group} groupStats={groupStats}/>
                </>
            )}
            {!loading && !group && (
                <div className="">Group not found.</div>
            )}
        </>
    )
}

export default GroupDetail;