import { useEffect, useState } from "react";

import UserList from "../user/UserList";
import AuthForm from "../auth/AuthForm";
import FormInput from "../input/FormInput";

import type { User } from "../../types/User";
import type { GroupCreate } from "../../types/Groups";

import { getAllUsers } from "../../api/userService";
import { createGroup } from "../../api/groupService";

function CreateGroup() {

    const [usersAvailable, setUsersAvailable] = useState<User[]>([]); // Array of users to initially add to new group
    const [usersSelected, setUsersSelected] = useState<User[]>([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        getAllUsers()
            .then((users) => {
                setUsersAvailable(users)
            }).catch((err: Error) => {
                setError(err.message)
            })
    }, []);

    const handleCreateGroup = async () => {
        const payload: GroupCreate = {
            name: name,
            description: description,
            initial_members: usersSelected.map(user => {
                return { user_id: user.id };
            })
        };
        createGroup(payload)
    }

    if (error) return <div>{error}</div>;

    return (
        <>
            <div className="flex items-center justify-center ">
                <AuthForm
                    title={"New Group"}
                    subtitle={""}
                    onSubmit={handleCreateGroup}
                    children={
                        <>
                            <FormInput placeholder={"Name"} onChange={(e) => setName(e.target.value)} required={false} />
                            <FormInput placeholder={"Description"} onChange={(e) => setDescription(e.target.value)} required={false} />
                            <UserList users={usersAvailable} usersSelected={usersSelected} setUsersSelected={setUsersSelected} isAdding={true} />
                        </>
                    }
                    footer={<button className="bg-secondary text-black py-2 px-4 rounded-2xl 
                        font-semibold cursor-pointer hover:bg-background_hov hover:scale-105 
                        transition-transform duration-150 ease-in-out" onClick={handleCreateGroup}>Create Group</button>}
                />
                <div className="flex justify-start items-start p-5 mt-10">
                    <div className="bg-background w-[400px] max-w-[420px] border border-border shadow-main_card rounded-2xl px-9 py-10">

                        <UserList users={usersSelected} usersSelected={usersSelected} setUsersSelected={setUsersSelected} isAdding={false} />
                    </div>
                </div>
            </div>

        </>
    )
}

export default CreateGroup;