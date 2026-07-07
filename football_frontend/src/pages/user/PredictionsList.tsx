import { useState, useEffect } from "react";
import axios from "axios";


import './PredictionsList.css'

import { TableHead, TableRowPredictions } from "../../components/table/Table";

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

export interface Prediction {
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

    const headers = ["Kickoff", "Home", "Away", "Result", "Prediction"]

    return (
        <div className="bg-surface border border-border rounded-2xl shadow-custom p-6 mt-4">
            <div className="table-title">Recent Predictions</div>
            <table className="w-full border-collapse">
                <TableHead headers={headers} />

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
   

    
    return (
        <TableRowPredictions prediction={prediction}></TableRowPredictions>
    );
}

export default PredictionsList