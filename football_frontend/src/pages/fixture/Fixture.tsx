import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import dayjs from "dayjs";

import PredictionInput from "../../components/input/PredictionInput";

import { createPrediction, getCurrentUserFixturePrediction, updatePrediction } from "../../api/predictionService";
import { getFixture } from "../../api/fixtureService";

import type { Prediction, predictionCreate } from "../../types/Predictions";
import type { FixtureType } from "../../types/Fixtures";
import LoadingScreen from "../../components/ux/LoadingScreen";
import ErrorMessageCard from "../../components/error/ErrorMessageCard";

function Fixture() {

    const { fixture_id } = useParams();
    const navigate = useNavigate();

    const [fixture, setFixture] = useState<FixtureType | null>(null);
    const [prediction, setPrediction] = useState<Prediction | null>(null);

    const [homePrediction, setHomePrediction] = useState<number>(0);
    const [awayPrediction, setAwayPrediction] = useState<number>(0);

    const [fixtureLoading, setFixtureLoading] = useState(true);
    const [predictionLoading, setPredictionLoading] = useState(true);

    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (fixture_id) {
            getFixture(parseInt(fixture_id))
                .then((fixture) => {
                    setFixture(fixture)
                }).catch((err: Error) => {
                    setError(err.message)
                }).finally(() => {
                    setFixtureLoading(false)
                })

            getCurrentUserFixturePrediction(parseInt(fixture_id))
                .then((prediction) => {
                    if (prediction) {
                        setPrediction(prediction)
                        setHomePrediction(prediction.home_score_prediction)
                        setAwayPrediction(prediction.away_score_prediction)
                    }
                }).catch((err: Error) => {
                    setError(err.message)
                }).finally(() => {
                    setPredictionLoading(false)
                })
        }
    }, [fixture_id])

    const handleSubmitPrediction = async () => {
        try {
            const payload: predictionCreate = {
                fixture_id: Number(fixture_id),
                home_score_prediction: homePrediction,
                away_score_prediction: awayPrediction
            };

            createPrediction(payload)
            navigate("/predictions")

        } catch (err) {
            console.log("Error submitting prediction", err);
        }
    };
    const handleEditPrediction = async () => {
        try {
            const payload: predictionCreate = {
                fixture_id: Number(fixture_id),
                home_score_prediction: homePrediction,
                away_score_prediction: awayPrediction
            };

            updatePrediction(payload)
            navigate("/predictions")

        } catch (err) {
            console.log("Error submitting prediction", err);
        }
    };

    const loading = fixtureLoading || predictionLoading;

    // 7. Conditional rendering based on state
    if (loading) return <LoadingScreen />
    if (error) return <ErrorMessageCard message={error} />

    return (

        <div className="max-w-2xl mx-auto mt-12">
            <div
                className="rounded-3xl border border-border
                    bg-card shadow-custom
                    p-8"
            >
                {/* Date */}
                <div className="text-centertext-gray-400">
                    {dayjs(fixture?.kickoff_date)
                        .format("ddd D MMM • HH:mm")
                    }
                </div>

                {/* Teams */}
                <div className="grid grid-cols-[1fr_auto_1fr]
                    items-center
                    my-10
                ">
                    <div className="flex flex-col items-center gap-3 
                    ">
                        <img
                            className="
                            h-8 md:h-20 
                            w-8 md:w-16
                            my-4"
                            src={`${import.meta.env.VITE_API_URL}/logos/${fixture?.home_team.logo_url}`}
                            alt={fixture?.home_team.name}
                        />
                        <h2 className="text-2xl font-bold">
                            {fixture?.home_team.name}
                        </h2>
                    </div>
                    <div
                        className="rounded-full
                            border border-border
                            bg-background
                            px-6 py-3
                            font-bold text-gray-400
                        "
                    >
                        VS
                    </div>
                    <div className="flex flex-col items-center gap-3 
                    
                    ">
                        <img
                            className="
                            h-8 md:h-20 
                            w-8 md:w-16
                            my-4"
                            src={`${import.meta.env.VITE_API_URL}/logos/${fixture?.away_team.logo_url}`}
                            alt={fixture?.away_team.name}
                        />
                        <h2 className="text-2xl font-bold text-center">
                            {fixture?.away_team.name}
                        </h2>
                    </div>
                </div>
                {/* Location */}
                <div className="text-center text-gray-400 mb-10
                ">
                    {fixture?.location}
                </div>
                {/* Prediction */}
                <div className="flex flex-col items-center gap-6">
                    <h3 className="
                        uppercase
                        tracking-widest
                        text-sm
                        text-gray-400
                    ">
                        Your Prediction
                    </h3>
                    <div className="flex items-center">
                        <PredictionInput
                            prediction={homePrediction}
                            setPrediction={setHomePrediction}
                        />
                        <span className="mx-4
                            text-4xl
                            font-black
                        ">
                            -
                        </span>
                        <PredictionInput
                            prediction={awayPrediction}
                            setPrediction={setAwayPrediction}
                        />
                    </div>
                </div>
                {/* Submit */}
                {prediction?.is_submitted ? (
                    <button
                        className="mt-10 py-4
                        w-full rounded-xl bg-secondary
                        font-bold text-black
                        transition
                        hover:brightness-110
                        active:scale-[0.98]
                    "
                        onClick={handleEditPrediction}
                    >Edit Prediction</button>
                ) : (
                    <button
                        className="mt-10 py-4
                        w-full rounded-xl bg-secondary
                        font-bold text-black
                        transition
                        hover:brightness-110
                        active:scale-[0.98]
                    "
                        onClick={handleSubmitPrediction}
                    >
                        {prediction?.is_submitted
                            ? "Prediction Saved ✓"
                            : "Save Prediction"
                        }
                    </button>
                )}
            </div>
        </div>
    );
}


export default Fixture;