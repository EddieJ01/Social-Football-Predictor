import { useState, useEffect } from "react";
import axios from "axios";

function UserStats() {

    const [stats, setStats] = useState([]);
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



    return (
        <>
            <div className="total-predictions">Total Predictions: </div>
            <div className="">Correct Scores: </div>
            <div className="">Average Accuracy:  </div>
            <div className="">Avg points per game: </div>
            <div className="">Longest result streak: </div>
            <div className="">Current result streak: </div>
            <div className="">Best Week: </div>
            <div className="">Worst Week: </div>
            <div className="">Best Team: </div>
            <div className="">Worst Team: </div>
        </>
    )
}

export default UserStats;