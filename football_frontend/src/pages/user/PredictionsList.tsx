import { useState, useEffect } from "react";
import axios from "axios";

interface Prediction {
    id: number;
    fixture_id: number;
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
            <p>Fixture: {prediction.fixture_id}</p>
            <p>Home Score Prediction: {prediction.home_score_prediction}</p>
            <p>Away Score Prediction: {prediction.away_score_prediction}</p>
        </div>
    );
}

export default PredictionsList