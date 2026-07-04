import { useState, useEffect } from "react";
import axios from "axios";

interface Team {
    id: number;
    name: string;
}

interface Fixture {
    id: number;
    home_team: Team;
    away_team: Team;
    home_score: number | null;
    away_score: number | null;
}

interface Prediction {
    id: number;
    fixture: Fixture;
    user_id: number;
    home_score_prediction: number;
    away_score_prediction: number;
}

function PredictionsList() {
    const [predictions, setPredictions] = useState<Prediction[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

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

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            {predictions.map((prediction) => (
                <PredictionItem key={prediction.id} prediction={prediction} />
            ))}
        </div>
    );
}

interface PredictionItemProps {
    prediction: Prediction;
}

function PredictionItem({ prediction }: PredictionItemProps) {
    return (
        <div>
            <p>Fixture: {prediction.fixture.home_team.name} Vs {prediction.fixture.away_team.name}</p>
            <p>Home Score Prediction: {prediction.home_score_prediction}</p>
            <p>Away Score Prediction: {prediction.away_score_prediction}</p>
        </div>
    );
}

export default PredictionsList