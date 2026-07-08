import { useNavigate } from 'react-router';

import { TableHead, TableRowLeaderboard } from '../table/Table';

import type { UserStats } from '../../types/Stats';
import type { Group } from '../../types/Groups';





interface LeaderboardProps {
    scope: string,
    group: Group,
    groupStats: UserStats[]
}

function Leaderboard({ scope, group, groupStats }: LeaderboardProps) {

    const navigate = useNavigate();
    const leaderboard = [...group.members].sort((a, b) => (b.points ?? 0) - (a.points ?? 0));
    const statsByUserId = new Map(groupStats.map((stat) => [stat.user_id, stat]));
    

    const headers = ["Username", "Num Predictions", "Points", "Avg Accuracy", "Correct Results", "Correct Scores", "Current Streak"];
    
    return (
        <div className="bg-surface border border-border rounded-2xl shadow-custom p-6 mt-4">
            <table className="w-full border-collapse">
                <TableHead headers={headers} />
                <tbody>
                    {leaderboard.map((user) => {
                        const stats = statsByUserId.get(user.id);
        
                        return (
                    
                            <TableRowLeaderboard
                                key={user.id}
                                username={user.username}
                                numPredictions={stats?.number_predictions}
                                points={user.points}
                                accuracy={stats?.avg_accuracy}
                                correctResults={stats?.correct_results}
                                correctScores={stats?.correct_scores}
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
