import { useEffect, useState } from "react";
import { useParams } from "react-router";

import type { Group } from "../../types/Groups";
import axios from "axios";

function GroupDetail() {
   
    const { id } = useParams<{id: string }>()
    const [group, setGroup] = useState<Group | null>(null)

    const [loading, setloading] = useState(true);
 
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
            setloading(false);
        }
    }

    useEffect(() => {
        fetchGroup();
    }, [])


    
    return (
        <>
            {!loading && group && (
                <div className="">Group: {group.id} </div>
            )}
            {!loading && !group && (
                <div className="">Group not found.</div>
            )}
        </>
    )
}

export default GroupDetail;