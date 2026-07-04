import './Leaderboard.css'

function Leaderboard() {
    return (
        <>
            <div className="group-name">Group Name: GROUP</div>

            <table className="leaderboard-table">
                <thead>
                    <tr className='leaderboard-headers'>
                        <th>Username</th>
                        <th>Points</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td className="username">User 1</td>
                        <td className="points">356</td>
                    </tr>
                    <tr>
                        <td className="username">User 2</td>
                        <td className="points">23</td>
                    </tr>
                    <tr>
                        <td className="username">User 1</td>
                        <td className="points">356</td>
                    </tr>
                    <tr>
                        <td className="username">User 2</td>
                        <td className="points">23</td>
                    </tr>
                </tbody>
            </table>
        </>
    );
}

export default Leaderboard;