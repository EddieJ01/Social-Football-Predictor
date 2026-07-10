import { useState } from "react";
import axios from "axios";

import type { Fixture } from "../../types/Fixtures";
import type { Prediction } from "../../types/Predictions";

import TeamPrediction from "../prediction/TeamPrediction";

interface FixtureProps {
    fixture: Fixture;
    prediction: Prediction
}

function FixtureCard({ fixture, prediction }: FixtureProps) {


    const [homePrediction, setHomePrediction] = useState<number>(0);
    const [awayPrediction, setAwayPrediction] = useState<number>(0);
    const [submitted, setSubmitted] = useState(false);


    function handleEditPrediction() {
        setSubmitted(false);
        // TODO send PUT request to change state of prediction
    }

    const handleSubmitPrediction = async () => {

        try {
            const payload = {
                fixture_id: fixture.id,
                home_score_prediction: homePrediction,
                away_score_prediction: awayPrediction
            };

            const token = localStorage.getItem("token");
            const response = await axios.post(
                "/api/predictions/create",
                payload,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }

            );

            if (response) {
                setSubmitted(true);
            }

        } catch {
            console.log("Error submitting prediction:");
        }
    }

    return (
        <div className="
            fixture-info
            flex flex-col items-center justify-center
            border border-border rounded-2xl
            shadow-custom
            m-4 p-4
            cursor-pointer
            bg-transparent
            hover:bg-secondary/10
            hover:border-secondary/50
            hover:shadow-lg
            hover:-translate-y-1
            transition-all duration-200 ease-in-out
            ">
            <div
                data-role='fixture-container'
                className="flex items-center 
                mb-4 mt-1
                "
            >
                <img className="w-16 h-16" src={`/logos/${fixture.home_team.logo_url}`} alt="" />
                <div className="flex items-center justify-center 
                mx-8 p-4 w-16 h-16 
                bg-background rounded-full border border-border 
                text-md">
                    vs
                </div>
                <img className="w-16 h-16" src={`/logos/${fixture.away_team.logo_url}`} />
            </div>
            <div className="user-prediction-info 
            text-gray-300 font-extrabold text-2xl">
                Your Prediction:
            </div>
            <div className="user-prediction text-gray-300 font-extrabold text-2xl">
                {
                    prediction
                        ?
                        `${prediction.home_score_prediction} - ${prediction.away_score_prediction}`
                        :
                        "Not predicted"
                }
            </div>
            <div className="result-info
            text-gray-300 font-extrabold text-2xl">
                Result:
            </div>
            <div className="fixture-result
            text-gray-300 font-extrabold text-2xl">
                {
                    fixture.home_score
                        ?
                        `${fixture.home_score} - ${fixture.away_score}`
                        :
                        "Not yet played"
                }
            </div>
        </div>
    );
}

export default FixtureCard;