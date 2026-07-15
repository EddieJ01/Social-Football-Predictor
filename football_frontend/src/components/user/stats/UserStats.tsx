import { useState, useEffect } from "react";

import type { Team } from "../../../types/Fixtures";
import type { User } from "../../../types/User";

import StatCard from "./StatCard";
import { getCurrentUserStats, getUserStats } from "../../../api/statsService";
import LoadingScreen from "../../ux/LoadingScreen";


interface StatsType {
    best_rank: number
    number_predictions: number
    number_correct_result_predictions: number
    number_correct_score_predictions: number
    avg_accuracy: number
    avg_points_per_game: number
    longest_streak: number
    current_streak: number
    best_week: number
    worst_week: number
    best_team: Team
    worst_team: Team
}

interface userStatsProps {
    user: User | null
}

function UserStats({ user }: userStatsProps) {

    const [stats, setStats] = useState<StatsType | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        if (user) {
            getUserStats(user)
                .then((userStats) => {
                    setStats(userStats)
                }).catch((err: Error) => {
                    setError(err.message)
                }).finally(() => {
                    setLoading(false)
                })
        } else {
            getCurrentUserStats()
                .then((currentUserStats) => {
                    setStats(currentUserStats)
                }).catch((err: Error) => {
                    setError(err.message)
                }).finally(() => {
                    setLoading(false)
                })
        }
    }, []);


    return (
        <div className="flex items-center justify-center bg-[#1A1A1A] rounded-lg">
            {loading && (
                <LoadingScreen />
            )}

            {!loading && error && (
                <p className="text-red-500">{error}</p>
            )}

            {!loading && !error && stats && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 w-full">
                    <StatCard label="Best Rank" value={stats.best_rank} />
                    <StatCard label="Total Predictions" value={stats.number_predictions} />
                    <StatCard label="Correct Scores" value={stats.number_correct_score_predictions} />
                    <StatCard label="Correct Results" value={stats.number_correct_result_predictions} />
                    <StatCard label="Average Accuracy" value={`${(stats.avg_accuracy).toFixed(2)}%`} />
                    <StatCard label="Avg Points / Game" value={(stats.avg_points_per_game).toFixed(2)} />
                    <StatCard label="Longest Streak" value={stats.longest_streak} />
                    <StatCard label="Current Streak" value={stats.current_streak} accent />
                    <StatCard label="Best Week" value={stats.best_week} />
                    <StatCard label="Worst Week" value={stats.worst_week} />
                    <StatCard label="Best Team" value={stats.best_team?.name} />
                    <StatCard label="Worst Team" value={stats.worst_team?.name} />
                </div>
            )}
        </div>
    );
}

export default UserStats;