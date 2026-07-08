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

function PredictionsList({ predictions}) {

    const headers = ["Kickoff", "Home", "Away", "Result", "Prediction"]

    return (
        <div className="bg-surface border border-border rounded-2xl shadow-custom p-8 mr-4 mt-4 w-full">
            <div className="flex items-center">
                <div className="table-title mr-2">Recent Predictions</div>
                <div className="ml-2 bg-secondary font-semibold rounded-2xl text-black 
            p-2 mt-2 mb-2 shadow-[0_0_4px_rgba(0,0,0,0.1)] shadow-white
            hover:-translate-y-1 transition-transform duration-100 ease-in cursor-pointer">See All</div>
            </div>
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