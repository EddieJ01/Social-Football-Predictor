// 1. Imports
import { useState, useEffect } from "react";
import axios from "axios";

import PredictionsList from "./PredictionsList";
import UserStats from "./UserStats";
import Profile from "../../components/user/Profile";

import './Profile.css'

// 2. Type definitions
interface User {
    name: string;
    email: string;
    username: string,
    points: number
}



// 3. Component function
function ProfilePage() {
    // 4. State declarations
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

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
            <Profile />
            <div className="page-container">
                <div className="page-left">
                    <div className="profile-summary-container">
                        <div>Username: {user.username}</div>
                        <div>Current points: {user.points}</div>
                    </div>
                    <div className="rank-container">
                        <div className="global">Global Rank: </div>
                        <div className="national">National Rank: </div>
                        <div className="top-league-pos">Top League Position: </div>
                    </div>
                    <div className="user-stats-container">
                        <UserStats />
                    </div>
                </div>
                <div className="page-right">
                    <div className="predictions-list-container">
                        <PredictionsList />
                    </div>
                </div>
            </div>

        </>
    );
}

export default ProfilePage;