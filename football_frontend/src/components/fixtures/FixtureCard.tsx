import { useState } from "react";
import axios from "axios";

import type { Fixture } from "../../types/Fixtures";

import TeamPrediction from "../prediction/TeamPrediction";

import './FixtureCard.css'

interface FixtureProps {
    fixture: Fixture
}

function FixtureCard({ fixture }: FixtureProps) {


    const [homePrediction, setHomePrediction] = useState<number | "">("");
    const [awayPrediction, setAwayPrediction] = useState<number | "">("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmitPrediction = async () => {
        // Validation: Ensure the user typed both scores before sending
        if (homePrediction === "" || awayPrediction === "") {
            alert("Please enter a score prediction for both teams!");
            return;
        }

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
        <>
            {!submitted ? (
                <div
                    data-role='fixture-container'
                    className="flex justify-center items-center bg-surface
                            border border-solid border-border rounded-2xl 
                            shadow-[0_0_4px_rgba(0,0,0,0.1)] shadow-white w-max pl-2 pr-2 mb-4">

                    <TeamPrediction 
                        prediction={homePrediction} 
                        setPrediction={setHomePrediction} 
                        teamLogo={fixture.home_team.logo_url} 
                        teamName={fixture.home_team.name}
                    />                    
                    <div className="m-2 p-2 bg-background rounded-2xl border border-border text-xs ">vs</div>
                    <TeamPrediction 
                        prediction={awayPrediction} 
                        setPrediction={setAwayPrediction} 
                        teamLogo={fixture.away_team.logo_url} 
                        teamName={fixture.away_team.name}
                    />

                    <button
                        className='bg-secondary font-semibold rounded-2xl text-black 
                        p-2 mt-2 mb-2 ml-4 shadow-[0_0_4px_rgba(0,0,0,0.1)] shadow-white
                        hover:-translate-y-1  transition-transform duration-100 ease-in'
                        onClick={handleSubmitPrediction}
                    >Submit!</button>
                </div>
            ) : (
                <div className="submiited-notification">Prediction Submitted</div>
            )}

        </>
    )
}

export default FixtureCard;