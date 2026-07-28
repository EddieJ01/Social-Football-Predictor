import { useState } from "react";
import { leaveGroup } from "../../api/groupService";
import { ConfirmationModal } from "../ux/Modal";
import { useNavigate } from "react-router";

interface LeaveGroupButtonProps {
    userId: number;
    groupId: number;
}

function LeaveGroupButton({ userId, groupId }: LeaveGroupButtonProps) {
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [isLeaving, setIsLeaving] = useState<boolean>(false);

    const navigate = useNavigate();

    const handleConfirm = async (): Promise<void> => {
        setIsLeaving(true);
        try {
            await leaveGroup(userId, groupId);
            setIsModalOpen(false);
        } catch (error) {
            // handle error state, e.g. display a message
        } finally {
            setIsLeaving(false);
            navigate('/groups/me')
        }
    };

    return (
        <>
            <button
                className="bg-red-500 p-2 rounded-2xl w-[50%] font-bold hover:bg-red-800"
                onClick={() => setIsModalOpen(true)}>Leave Group</button>

            {isModalOpen && (
                <ConfirmationModal
                    message="Are you sure you want to leave this group?"
                    onConfirm={handleConfirm}
                    onCancel={() => setIsModalOpen(false)}
                    isConfirming={isLeaving}
                />
            )}
        </>
    );
}

export default LeaveGroupButton;