import { useEffect, useState } from "react";

import GroupSummary from "../../components/group/GroupSummary";

import type { Group } from "../../types/Groups";

import { getCurrentUserGroups } from "../../api/groupService";


function MyGroups() {

    const [loading, setLoading] = useState<boolean>(true);
    const [groups, setGroups] = useState<Group[] | null>(null)

    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        getCurrentUserGroups()
            .then((groups) => {
                setGroups(groups)
            }).catch((err: Error) => {
                setError(err.message)
            }).finally(() => {
                setLoading(false)
            })
    }, [])

    if (error) return <div>{error}</div>

    return (
        <>
            {loading && (
                <div className="h-10 w-10 rounded-full border-4 border-white/20 border-t-yellow-400 animate-spin" />
            )}
            {!loading && (
                <>
                    <div className="ml-4 mt-4 text-2xl text-gray-300 font-extrabold">Your Groups</div>
                    {groups?.map((group) => (
                        <GroupSummary key={group.id} group={group} />
                    ))}
                </>

            )}
        </>
    )
}

export default MyGroups;