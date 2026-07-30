import { useNavigate } from 'react-router';

import { TableHead, TableRowLeaderboard } from '../table/Table';

import type { Leaderboard } from '../../types/Leaderboard';

interface LeaderboardProps {
    leaderboardStats: Leaderboard[] | null
}

function LeaderboardComponent({ leaderboardStats }: LeaderboardProps) {

    const navigate = useNavigate();

    // Including ClassName objects to allow for responsive mobile design
    const headers = [
        { label: "Rank", className: "" },
        { label: "Username", className: "hidden sm:table-cell" },
        { label: "Points", className: "" },
        { label: "Predictions", className: "hidden md:table-cell" },
        { label: "Avg Accuracy", className: "hidden lg:table-cell" },
        { label: "Correct Results", className: "hidden lg:table-cell" },
        { label: "Correct Scores", className: "hidden xl:table-cell" },
        { label: "Current Streak", className: "hidden md:table-cell" },
    ];

    return (
        <div className="
        bg-surface border 
        border-border 
        rounded-2xl 
        shadow-custom 
        p-2 
        mt-4">
            <table className="w-full border-collapse">
                <TableHead headers={headers} />
                <tbody>
                    {leaderboardStats?.map((row) => {
                        const user = row.user;
                        const stats = row.user_stats;

                        return (
                            <TableRowLeaderboard
                                key={user.id}
                                rank={stats.current_rank}
                                username={user.username ? user.username : "n/a"}
                                points={user.points}
                                numPredictions={stats?.number_predictions}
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

export default LeaderboardComponent;
