import './Fixture.css'
import { useState } from 'react';
import axios from 'axios';

import NavBar from '../components/NavBar';
import { TestLogin } from './TestLogin';

interface FixtureProps {
    fixtureId: number, 
    
}


function Fixture({ 
    fixtureId, 
    }: FixtureProps) {

    const [homePrediction, setHomePrediction] = useState<number | "">("");
    const [awayPrediction, setAwayPrediction] = useState<number | "">("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const handleSubmitPrediction = async () => {
        // Validation: Ensure the user typed both scores before sending
        if (homePrediction === "" || awayPrediction === "") {
            alert("Please enter a score prediction for both teams!");
            return;
        }
        setIsSubmitting(true);

        try {
            
            const payload = {
                fixture_id: fixtureId, 
                home_score_prediction: homePrediction,
                away_score_prediction: awayPrediction
            };

            const token = localStorage.getItem("token");

            console.log(payload);

            const response = await axios.post(
                "/api/predictions/create",
                payload,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }

            );

            

            alert("Prediction submitted successfully!");
            console.log("Server response:", response.data);
        } catch {
            console.log("Error submitting prediction:");
            } finally {
            setIsSubmitting(false);
            }
        }

    return (

        <>
    
            <NavBar />
            <TestLogin />

            <div className="fixture-container">
                <div className="prediction-container">
                    <div className='team-name'>Arsenal</div>
                    <img className="home team_image" src="arsenal.svg"  />             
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
                    <div className='team-name'>Chelsea</div>
                    <img className="away team_image" src="chelsea.svg"  />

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
        </>
    )
}

export default Fixture;