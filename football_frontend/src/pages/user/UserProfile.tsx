// 1. Imports
import { useState, useEffect } from "react";
import { useParams } from "react-router";
import axios from "axios";

import PredictionsList from "./PredictionsList";

import Profile from '../../components/user/ProfileSummary'
import LeaderboardRank from "../../components/leaderboard/LeaderboardRank";
import UserStats from "../../components/user/stats/UserStats";


import type { User } from "../../types/User";
import ProfileSummary from "../../components/user/ProfileSummary";


// 3. Component function
function UserProfile() {
    // 4. State declarations
    const { user_id } = useParams<{id: string}>();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // 5. Async function definition
    console.log(`user id: ${user_id}`)

    async function fetchProfile() {
        try {
            const token = localStorage.getItem("token")
            const response = await axios.get(
                `/api/users/${user_id}`,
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
            <div className="page-container flex justify-around items-center">
                <div className="flex-1 flex flex-col items-center">
                    <ProfileSummary user={user} />
                    <LeaderboardRank />                    
                </div>
                <div className="flex-1 flex flex-col items-center">
                    <UserStats />
                    <PredictionsList />
                </div>
            </div>

        </>
    );
}

export default UserProfile;