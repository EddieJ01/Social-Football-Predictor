import { useNavigate } from 'react-router';

import { TableHead, TableRowLeaderboard } from '../table/Table';

import type { Leaderboard } from '../../types/Leaderboard';


interface LeaderboardProps {
    leaderboardStats: Leaderboard[]
}

function Leaderboard({ leaderboardStats }: LeaderboardProps) {

    const navigate = useNavigate();

    const headers = ["Name", "Username", "Num Predictions", "Points", "Avg Accuracy", "Correct Results", "Correct Scores", "Current Streak"];

    return (
        <div className="bg-surface border border-border rounded-2xl shadow-custom p-6 mt-4">
            <table className="w-full border-collapse">
                <TableHead headers={headers} />
                <tbody>
                    {leaderboardStats.map((row) => {
                        const user = row.user;
                        const stats = row.user_stats;

                        console.log(stats)

                        return (

                            <TableRowLeaderboard
                                key={user.id}
                                name={user.name}
                                username={user.username}
                                numPredictions={stats?.number_predictions}
                                points={user.points}
                                accuracy={stats?.avg_accuracy}
                                correctResults={stats?.number_correct_result_predictions}
                                correctScores={stats?.number_correct_score_predictions}
                                currentStreak={stats?.current_streak}
                                onClick={() => navigate(`/users/${user.id}`)}
                            />

                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default Leaderboard;
