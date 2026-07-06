import { useState, useEffect } from "react";
import axios from "axios";
import type { Team } from "../../types/Fixtures";

interface StatsType {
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

function UserStats() {

    const [stats, setStats] = useState<StatsType | null>(null);
    const [error, setError] = useState<string | null>(null);

    async function getUserStats() {
        try {
            const token = localStorage.getItem("token")
            const response = await axios.get(
                "/api/stats/me",
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            console.log(response.data);

            setStats(response.data);
        } catch (err) {
            setError("Failed to load profile.");
        }
    }

    useEffect(() => {
        getUserStats();
    }, []);

    if (!stats) {
        return <div>Loading ...</div>
    }

    return (
        <>
            <div className="total-predictions">Total Predictions: {stats.number_predictions} </div>
            <div className="">Correct Scores: {stats.number_correct_score_predictions}</div>
            <div className="">Correct Results: {stats.number_correct_result_predictions}</div>
            <div className="">Average Accuracy: {stats.avg_accuracy} </div>
            <div className="">Avg points per game: {stats.avg_points_per_game} </div>
            <div className="">Longest result streak: {stats.longest_streak}</div>
            <div className="">Current result streak: {stats.current_streak}</div>
            <div className="">Best Week: {stats.best_week}</div>
            <div className="">Worst Week: {stats.worst_week}</div>
            <div className="">Best Team: {stats.best_team.name}</div>
            <div className="">Worst Team: {stats.worst_team.name}</div>
        </>
    )
}

export default UserStats;