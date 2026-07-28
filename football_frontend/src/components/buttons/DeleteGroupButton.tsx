import { useState } from "react";
import { deleteGroup } from "../../api/groupService";
import { ConfirmationModal } from "../ux/Modal";
import { useNavigate } from "react-router";

interface DeleteGroupButtonProps {
    groupId: number;
}

function DeleteGroupButton({ groupId }: DeleteGroupButtonProps) {
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [isDeleting, setIsDeleting] = useState<boolean>(false);

    const navigate = useNavigate();

    const handleConfirm = async (): Promise<void> => {
        setIsDeleting(true);
        try {
            await deleteGroup(groupId);
            setIsModalOpen(false);
        } catch (error) {
            // handle error state, e.g. display a message
        } finally {
            setIsDeleting(false);
            navigate('/groups/me')
        }
    };

    return (
        <>
            <button
                className="bg-red-500 p-2 rounded-2xl w-[50%] font-bold hover:bg-red-800"
                onClick={() => setIsModalOpen(true)}>Delete Group</button>

            {isModalOpen && (
                <ConfirmationModal
                    message="Are you sure you want to delete this group?"
                    onConfirm={handleConfirm}
                    onCancel={() => setIsModalOpen(false)}
                    isConfirming={isDeleting}
                />
            )}
        </>
    );
}

export default DeleteGroupButton;