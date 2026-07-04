import { useState } from "react";
import axios from "axios";

import type { Fixture } from "../../types/Fixtures";

import './FixtureCard.css'

interface FixtureProps {
    fixture: Fixture
}

function FixtureCard( { fixture }  :  FixtureProps ) {

    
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
                    <div className={`fixture-container fixture-${fixture.id}`}>
                        <div className="prediction-container">
                            <div className='team-name'>{fixture.home_team.name}</div>
                            <img className="home team_image" src={fixture.home_team.logo_url} />
                            <input
                                type="number"
                                className="prediction-input home-prediction"
                                value={homePrediction}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    const val = e.target.value === "" ? "" : parseInt(e.target.value, 10)
                                    setHomePrediction(val);
                                }}
                            />
                        </div>
                        <div className="prediction-container">
                            <div className='team-name'>{fixture.away_team.name}</div>
                            <img className="away team_image" src={fixture.away_team.logo_url} />

                            <input
                                type="number"
                                className="prediction-input away-prediction"
                                value={awayPrediction}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                    const val = e.target.value === "" ? "" : parseInt(e.target.value, 10)
                                    setAwayPrediction(val);
                                }}
                            />
                        </div>

                        <button
                            className='submit-prediction-button'
                            onClick={handleSubmitPrediction}
                        >Submit Prediction!</button>
                    </div>
            ) : (
                <div className="submiited-notification">Prediction Submitted</div>
            )}
     
        </>
    )
}

export default FixtureCard;