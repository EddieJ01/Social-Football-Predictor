import { useEffect, useState } from "react";

import GroupSummary from "../../components/group/GroupSummary";

import type { Group } from "../../types/Groups";

import { getCurrentUserGroups, joinGroup } from "../../api/groupService";
import LoadingScreen from "../../components/ux/LoadingScreen";
import { useNavigate } from "react-router";
import ErrorMessageCard from "../../components/error/ErrorMessageCard";
import { Modal } from "../../components/ux/Modal";
import JoinGroup from "../../components/group/JoinGroup";

export interface JoinGroupRequest {
    invite_code: string
}


function MyGroups() {

    const [loading, setLoading] = useState<boolean>(true);
    const [groups, setGroups] = useState<Group[] | null>(null)
    const [showJoinModal, setShowJoinModal] = useState(false);
    const [joined, setJoined] = useState(false);

    const [error, setError] = useState<string | null>(null);

    const navigate = useNavigate();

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

    if (error) return <ErrorMessageCard message="You must be signed in to view your groups" />

    const handleJoinSubmit = async (code: string) => {
        // call your join-group API here
        const request: JoinGroupRequest = { invite_code: code }
        const response = await joinGroup(request)
        console.log('Joining with code:', code);
        if (response) {
            setJoined(true)
            setShowJoinModal(false);
        }
    };

    return (
        <>
            {loading && (
                <LoadingScreen />
            )}
            {!loading && (
                <>
                    <div className="ml-4 mt-4 text-2xl text-gray-300 font-extrabold">Your Groups</div>
                    <div className="flex mx-4 mt-2 ">

                        <button
                            onClick={() => setShowJoinModal(true)}
                            className="
                h-12 mx-4 p-2 bg-secondary cursor-pointer rounded-lg font-semibold
                shadow-main_card text-black transition-all duration-200 ease-in-out
                hover:-translate-y-1 hover:scale-[1.02] hover:bg-secondary/80 hover:shadow-lg"
                        >
                            Join Group
                        </button>
                        <button
                            onClick={() => navigate('/group/new')}
                            className="
                        h-12
                        mx-4
                        p-2
                        bg-secondary 
                        cursor-pointer 
                        rounded-lg 
                        font-semibold 
                        shadow-main_card 
                        text-black
                        transition-all duration-200 ease-in-out
                        hover:-translate-y-1
                        hover:scale-[1.02]
                        hover:bg-secondary/80
                        hover:shadow-lg ">Create Group</button>
                    </div>

                    {groups?.map((group) => (
                        <GroupSummary key={group.id} group={group} />
                    ))}
                </>

            )}
            {showJoinModal && (
                <Modal onClose={() => setShowJoinModal(false)}>
                    <JoinGroup
                        onClose={() => setShowJoinModal(false)}
                        onSubmit={handleJoinSubmit}
                    />
                </Modal>
            )}
            {joined && (
                <div className="">Joined Group</div >
            )}

        </>
    )
}

export default MyGroups;