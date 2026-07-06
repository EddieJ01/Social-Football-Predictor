import { useState, useEffect } from "react";
import axios from "axios";
import dayjs from "dayjs";

import './PredictionsList.css'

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
    matchweek: number;
    kickoff: string
}

interface Prediction {
    id: number;
    fixture: Fixture;
    user_id: number;
    home_score_prediction: number;
    away_score_prediction: number;
    correct_score: boolean;
    correct_result: boolean;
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
        <div className="predictions-table-wrapper">
            <div className="table-title">Recent Predictions</div>
            <table className="predictions-table">
                <thead>
                    <tr>
                        <th>Kickoff</th>
                        <th>Home</th>
                        <th>Away</th>
                        <th>Result</th>
                        <th>Prediction</th>
                    </tr>
                </thead>
                <tbody>
                    {predictions.map((prediction) => (
                        <PredictionItem key={prediction.id} prediction={prediction} />
                    ))}
                </tbody>
            </table>
        </div>
    );
}

interface PredictionItemProps {
    prediction: Prediction;
}

function PredictionItem({ prediction }: PredictionItemProps) {
    const date = dayjs(prediction.fixture.kickoff).format("DD MMMM YYYY");

    const isCorrect = prediction.correct_result;

    
    return (
        <tr>
            <td>{date}</td>
            <td>{prediction.fixture.home_team.name}</td>
            <td>{prediction.fixture.away_team.name}</td>
            <td className="result-cell">
                {prediction.fixture.home_score} - {prediction.fixture.away_score}
            </td>
            <td className={isCorrect ? "prediction-correct" : "prediction-incorrect"}>
                {prediction.home_score_prediction} - {prediction.away_score_prediction}
            </td>
        </tr>
    );
}

export default PredictionsList