import axios from "axios";
import { useEffect, useState } from "react";
import GroupSummary from "../../components/group/GroupSummary";
import type { Group } from "../../types/Groups";


function MyGroups() {

    const [loading, setLoading] = useState<boolean>(true);
    const [groups, setGroups] = useState<Group[] | null>(null)
    
    async function fetchGroups() {
        const token = localStorage.getItem("token");
        try {
            const response = await axios.get(
                "/api/groups/me",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                }
            )

            console.log(response.data);
            if (response) {
                setGroups(response.data);
            }
        } catch(err) {
            console.log("Error");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchGroups();
    }, [])
    
    return (
        <>
            {loading && (
                <div className="h-10 w-10 rounded-full border-4 border-white/20 border-t-yellow-400 animate-spin" />
            )}
            {!loading && (
                <>
                    <div className="ml-4 mt-4 text-2xl text-gray-300 font-extrabold">Your Groups</div>
                    {groups.map((group) => (
                        <GroupSummary key={group.id} group={group}/>
                    ))}
                </>
                
            )}
        </>    
    )
}

export default MyGroups;