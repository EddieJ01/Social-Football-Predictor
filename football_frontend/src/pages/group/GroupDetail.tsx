import { useEffect, useState } from "react";
import { useParams } from "react-router";

import type { Group } from "../../types/Groups";
import type { Leaderboard } from "../../types/Leaderboard";

import LeaderboardComponent from "../../components/leaderboard/LeaderboardComponent";

import { sortByPoints } from "../../utils/leaderboard";
import { getGroup, updateInviteCode } from "../../api/groupService";
import { getGroupLeaderboard } from "../../api/leaderboardService";
import LoadingScreen from "../../components/ux/LoadingScreen";
import ErrorMessageCard from "../../components/error/ErrorMessageCard";
import { getCurrentUser } from "../../api/userService";
import type { User } from "../../types/User";
import DeleteGroupButton from "../../components/buttons/DeleteGroupButton";
import LeaveGroupButton from "../../components/buttons/LeaveGroupButton";
import { RotateCw } from "lucide-react";


interface GroupDetailProps {
    currentUser: User | null;
    setCurrentUser: React.Dispatch<React.SetStateAction<User | null>>
}

function GroupDetail({ currentUser, setCurrentUser }: GroupDetailProps) {

    const { id } = useParams<{ id: string }>()
    const [group, setGroup] = useState<Group | null>(null)

    const [groupLoading, setGroupLoading] = useState(true);
    const [leaderboardLoading, setLeaderboardLoading] = useState(true);
    const [userLoading, setUserLoading] = useState(true);
    const [inviteCode, setInviteCode] = useState<string | null>(null);

    const [leaderboardData, setLeaderboardData] = useState<Leaderboard[] | null>(null);

    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        if (id) {
            const groupId = parseInt(id)
            getGroup(groupId)
                .then((group) => {
                    setGroup(group)
                    setInviteCode(group.invite_code)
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

    useEffect(() => {
        console.log("getting current User")
        if (!currentUser) {
            getCurrentUser()
                .then((currentUser) => {
                    setCurrentUser(currentUser)
                }).catch((err: Error) => {
                    setError(err.message)
                }).finally(() => {
                    setUserLoading(false)
                })
        } {
            setUserLoading(false);
        }
    }, [currentUser, setCurrentUser])

    const handleUpdateInviteClick = async () => {
        if (id) {
            const groupId = parseInt(id);
            updateInviteCode(groupId)
                .then((code) => {
                    setInviteCode(code.invite_code);
                }).catch((err: Error) => {
                    setError(err.message)
                })
        }
    };

    const loading = groupLoading || leaderboardLoading || userLoading;

    const leaderboard = group ? sortByPoints(group.members) : [];
    const leader = leaderboard[0] ?? null;

    if (loading) return <LoadingScreen />
    if (error) return <ErrorMessageCard message={error} />

    const isOwner = (group?.owner.id == currentUser?.id);

    return (
        <>
            {!loading && group && (
                <div className="flex 
                flex-col 
                bg-surface 
                border border-border 
                shadow-custom  
                rounded-2xl 
                my-8 
                p-8
                md:max-w-[50%]
                mx-2 md:mx-auto">

                    <div className="flex flex-col md:flex-row justify-evenly mb-8">
                        <div className="left flex flex-col">
                            {isOwner && (
                                <>
                                    <div className="flex items-center my-1 md:my-4">
                                        <span className="text-sm md:text-3xl mr-2">Invite Code:</span>
                                        <span className="underline text-secondary text-sm md:text-xl">{inviteCode}</span>
                                        <div className="ml-1 md:ml-4 my-1 md:my-4 cursor-pointer" onClick={handleUpdateInviteClick}><RotateCw /></div>
                                    </div>
                                </>
                            )}
                            <div className="my-1 md:my-4"><span className="text-sm md:text-3xl mr-2">Name:</span><span className="text-secondary text-sm md:text-base">{group.name}</span> </div>
                            <div className="my-1 md:my-4"><span className="text-sm md:text-3xl mr-2">Created by</span><span className="text-secondary"> {group.creator.username}</span></div>

                        </div>
                        <div className="flex flex-col justify-center">
                            {!isOwner && id && currentUser && (
                                <LeaveGroupButton userId={currentUser.id} groupId={parseInt(id)} />
                            )}
                            {isOwner && id && (
                                <DeleteGroupButton groupId={parseInt(id)} />
                            )}
                            <div className="my-1 md:my-4"><span className="text-sm md:text-3xl mr-2">Number of Members:</span><span className="text-secondary text-sm md:text-3xl">{group.members.length}</span></div>
                            <div className="my-1 md:my-4"><span className=" text-lg md:text-3xl mr-2">1st Place</span><span className="text-secondary text-md md:text-3xl"> {leader?.username ?? "No members yet"} ({leader?.points} pts)</span></div>
                        </div>
                    </div>
                    <LeaderboardComponent leaderboardStats={leaderboardData} />
                </div >
            )
            }
            {
                !loading && !group && (
                    <div className="">Group not found.</div>
                )
            }
        </>
    )
}

export default GroupDetail;