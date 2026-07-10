// 1. Imports
import { useState, useEffect } from "react";
import axios from "axios";

import PredictionsList, { type Prediction } from "./PredictionsList";

import LeaderboardRank from "../../components/leaderboard/LeaderboardRank";
import UserStats from "../../components/user/stats/UserStats";
import ProfileSummary from "../../components/user/ProfileSummary";
import type { User } from "../../types/User";



// 3. Component function
function ProfilePage() {
    // 4. State declarations
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const [predictions, setPredictions] = useState<Prediction[]>([]);
    // 5. Async function definition

    async function fetchProfile() {
        try {
            const token = localStorage.getItem("token")
            const response = await axios.get(
                "/api/users/me",
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            setUser(response.data);
        } catch (err) {
            setError("Failed to load profile.");
        } finally {
            setLoading(false);
        }
    }

    async function fetchPredictions() {
        const token = localStorage.getItem("token");
        if (!token) return;

        const response = await axios.get<Prediction[]>("/api/predictions/me", {
            headers: { Authorization: `Bearer ${token}` }
        });
        setPredictions(response.data);

        setLoading(false);
    }

    useEffect(() => {
        fetchPredictions();
    }, []);

    // 6. Effect hook to trigger the call
    useEffect(() => {
        fetchProfile();
    }, []);

    // 7. Conditional rendering based on state
    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    // 8. Main JSX return
    return (
        <>
            <div className="page-container flex flex-col max-w-[50%] mx-auto">
                <div className="flex flex-col items-center w-full">
                    <ProfileSummary user={user} />
                </div>

                <div className="flex-1 flex flex-col items-stretch w-full">
                    <LeaderboardRank />
                </div>
                <div className="flex-1 flex flex-col w-full">
                    <UserStats />
                    <PredictionsList predictions={predictions} />
                </div>
            </div>

        </>
    );
}

export default ProfilePage;