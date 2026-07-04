import './Leaderboard.css'

function Leaderboard() {
    return (
        <>
            <div className="group-name">Group Name: GROUP</div>

            <table className="leaderboard-table">
                <tr className='leaderboard-headers'>
                    <th>Username</th>
                    <th>Points</th>
                </tr>
                {/* PASS IN a group as a prop, map each user from group to a new row and pass in username and points */}
                <tr>
                    <td className="username">User 1</td>
                    <td className="points">356</td>
                    
                </tr>
                <tr>
                    <td className="username">User 2</td>
                    <td className="points">23</td>
                    
                </tr>
                
            </table>
        </>
    );
}

export default Leaderboard;