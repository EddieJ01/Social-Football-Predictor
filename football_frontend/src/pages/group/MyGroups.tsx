import axios from "axios";
import { useEffect, useState } from "react";

interface Group {
    id: int,
    name: string,
    description: string,
    creator_id: number, 
    owner_id: number
}

function MyGroups() {

    const [groups, setGroups] = useState<Group[] | null>(null)
    const [loading, setLoading] = useState<boolean>(true);
    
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
                groups.map((group) => (
                    <div key={group.id} className="">{group.name}</div>
                ))
                
            )}
        </>    
    )
}

export default MyGroups;