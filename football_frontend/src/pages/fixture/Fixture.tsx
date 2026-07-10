import axios from "axios";
import { useState } from "react";
import { useParams } from "react-router";

function Fixture() {

    const { fixture_id } = useParams();

    console.log(fixture_id)

    const [submitted, setSubmitted] = useState(false);
    const [homePrediction, setHomePrediction] = useState(0);
    const [awayPrediction, setAwayPrediction] = useState(0);


    const handleSubmitPrediction = async () => {

        try {
            const payload = {
                fixture_id: fixture_id,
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
            <div className="actual-card flex flex-col">
                <div className="result-info flex">
                    <div className="logo-home"></div>
                    <div className="result">

                    </div>
                    <div className="logo-away">Away logo</div>
                </div>
                <div className="match-info">
                    <div className="date">Date</div>
                    <div className="location">Location</div>
                </div>
            </div>
        </>
    )
}

export default Fixture;