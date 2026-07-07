import { useEffect } from 'react';


function TableRow({ username, points }) {
    return (
        <tr className="border-b border-border hover:bg-background_hov/10 transition-colors duration-150">
            <td className="text-gray-300 font-bold py-3 px-4">{username}</td>
            <td className="text-gray-300 font-bold text-right py-3 px-4">{points}</td>
        </tr>
    );
}

function TableHead() {
    return (
        <thead>
            <tr className="border-b border-border">
                <th className="text-left text-sm text-secondary font-bold uppercase tracking-wide py-2 px-4">
                    Username
                </th>
                <th className="text-right text-sm  text-secondary font-bold uppercase tracking-wide py-2 px-4">
                    Points
                </th>
            </tr>
        </thead>
    )
}

function Leaderboard({ scope }) {



    useEffect(() => {
        console.log(`clicked ${scope}`);
    }, [scope]);

    const users = [
        { username: "User 1", points: 356 },
        { username: "User 2", points: 23 },
    ];

    return (
        <div className="bg-surface border border-border rounded-2xl shadow-custom p-6 mt-4">
            <table className="w-full border-collapse">
                <TableHead />
                <tbody>
                    {users.map((user, index) => (
                        <TableRow key={index} username={user.username} points={user.points} />
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Leaderboard;
