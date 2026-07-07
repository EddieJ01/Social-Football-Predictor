function UserList({ users, usersSelected, setUsersSelected, isAdding }) {

    function toggleUserSelection(user) {
        setUsersSelected((prevSelected) =>
            prevSelected.some((u) => u.id === user.id)
                ? prevSelected.filter((u) => u.id !== user.id)
                : [...prevSelected, user]
        );
    }
    
    return (
        <>
            {isAdding ? <span>Select Users</span> : <span>Users Selected - click to remove</span>}
            <div className="max-h-32 overflow-y-auto border border-border rounded-lg bg-surface mb-10 mt-3">

                {users.map((user) => (
                    <div
                        key={user.id}
                        className="px-2 py-3 border-b border-border last:border-b-0 text-gray-300 text-xs cursor-pointer hover:bg-secondary hover:text-black"
                        onClick={() => toggleUserSelection(user)}
                    >
                        {user.name}
                    </div>
                ))}
            </div>
        </>
        );
    
}
export default UserList;