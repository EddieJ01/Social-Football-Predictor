// 1. Imports
import { useState, useEffect } from "react";
import axios from "axios";

import PredictionsList from "./PredictionsList";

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
                    headers: { Authorization: `Bearer ${token}`}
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
            <div className="summary-container">
                <h1>Welcome: {user.name}</h1>
                <h1>Username: {user.username}</h1>
                <h1>Welcome: {user.points}</h1>
            </div>
            <div className="predictions-list">
                <PredictionsList />
            </div>
        </>
    );
}

export default ProfilePage;