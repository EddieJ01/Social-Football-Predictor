import { useEffect } from 'react';

import { TableHead, TableRowLeaderboard } from '../table/Table';


function Leaderboard({ scope }) {



    useEffect(() => {
        console.log(`clicked ${scope}`);
    }, [scope]);

    const users = [
        { username: "User 1", points: 356 },
        { username: "User 2", points: 23 },
    ];

    const headers = ["Username", "Points"];
    return (
        <div className="bg-surface border border-border rounded-2xl shadow-custom p-6 mt-4">
            <table className="w-full border-collapse">
                <TableHead headers={headers}/>
                <tbody>
                    {users.map((user, index) => (
                        <TableRowLeaderboard key={index} username={user.username} points={user.points} />
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Leaderboard;
