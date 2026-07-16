import { useEffect, useState } from "react";

import UserList from "../user/UserList";
import AuthForm from "../auth/AuthForm";
import FormInput from "../input/FormInput";

import type { User } from "../../types/User";
import type { GroupCreate } from "../../types/Groups";

import { getAllUsers } from "../../api/userService";
import { createGroup } from "../../api/groupService";
import { useNavigate } from "react-router";
import ErrorMessageCard from "../error/ErrorMessageCard";

function CreateGroup() {

    const [usersAvailable, setUsersAvailable] = useState<User[]>([]); // Array of users to initially add to new group
    const [usersSelected, setUsersSelected] = useState<User[]>([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const [error, setError] = useState<string | null>(null);
    const [created, setCreated] = useState(false);

    const navigate = useNavigate();


    useEffect(() => {
        getAllUsers()
            .then((users) => {
                setUsersAvailable(users)
            }).catch((err: Error) => {
                setError(err.message)
            })

        setCreated(false)
    }, []);

    const handleCreateGroup = async () => {
        const payload: GroupCreate = {
            name: name,
            description: description,
            initial_members: usersSelected.map(user => {
                return { user_id: user.id };
            })
        };
        const response = await createGroup(payload)
        if (response) {
            navigate('/groups/me')
        }
    }

    if (error) return <ErrorMessageCard message={error} />


    return (
        <div className="mx-auto w-full max-w-3xl px-4 py-6">
            {!created ? (
                <div className="rounded-2xl border border-border bg-background shadow-main_card p-5 md:p-8">
                    <h1 className="text-2xl font-bold">New Group</h1>
                    <p className="mt-1 text-sm text-gray-400">
                        Create a group and choose the members.
                    </p>

                    <div className="mt-6 space-y-4">
                        <FormInput
                            placeholder="Group name"
                            onChange={(e) => setName(e.target.value)}
                        />

                        <FormInput
                            placeholder="Description"
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    <div className="mt-6">
                        <div className="flex items-center justify-between">
                            <h2 className="font-semibold">
                                Members
                            </h2>

                            <span className="text-sm text-gray-400">
                                {usersSelected.length} selected
                            </span>
                        </div>

                        {usersSelected.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                                {usersSelected.map((user) => (
                                    <span
                                        key={user.id}
                                        className="rounded-full bg-secondary px-3 py-1 text-sm text-black"
                                    >
                                        {user.username}
                                    </span>
                                ))}
                            </div>
                        )}

                        <div className="mt-4 max-h-96 overflow-y-auto rounded-xl border border-border divide-y divide-border">
                            {usersAvailable.map((user) => {
                                const selected = usersSelected.some(
                                    (u) => u.id === user.id
                                );

                                return (
                                    <label
                                        key={user.id}
                                        className="flex cursor-pointer items-center gap-3 p-4"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selected}
                                            onChange={() => {
                                                if (selected) {
                                                    setUsersSelected(
                                                        usersSelected.filter(
                                                            (u) => u.id !== user.id
                                                        )
                                                    );
                                                } else {
                                                    setUsersSelected([
                                                        ...usersSelected,
                                                        user,
                                                    ]);
                                                }
                                            }}
                                            className="h-5 w-5 accent-secondary"
                                        />

                                        <div className="flex flex-col">
                                            <span className="font-medium">
                                                {user.username}
                                            </span>

                                            {user.email && (
                                                <span className="text-sm text-gray-400">
                                                    {user.email}
                                                </span>
                                            )}
                                        </div>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    <button
                        onClick={handleCreateGroup}
                        className="mt-8 w-full rounded-2xl bg-secondary py-3 font-semibold text-black transition hover:scale-[1.02] hover:bg-background_hov active:scale-100"
                    >
                        Create Group
                    </button>
                </div>
            ) : (
                <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-border bg-background shadow-main_card">
                    <div className="text-center">
                        <h2 className="text-2xl font-bold">
                            🎉 Group Created
                        </h2>
                        <p className="mt-2 text-gray-400">
                            Your new group has been created successfully.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}

export default CreateGroup;