import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import PredictionInput from "../../components/input/PredictionInput";


function Fixture() {

    const { fixture_id } = useParams();

    console.log(fixture_id)

    const [submitted, setSubmitted] = useState(false);
    const [fixture, setFixture] = useState(null);
    const [homePrediction, setHomePrediction] = useState(0);
    const [awayPrediction, setAwayPrediction] = useState(0);

    const [loading, setLoading] = useState(true);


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

    useEffect(() => {
        async function fetchFixture() {
            try {
                const response = await axios.get(
                    `/api/fixtures/${fixture_id}`
                )

                setFixture(response.data);

            } catch (err) {
                console.log(err);
            } finally {
                setLoading(false)
            }
        }

        fetchFixture();
    }, [])



    return (
        <>
            <div className="max-w-2xl mx-auto mt-12">
                {loading && (
                    <div className="loading">Loading</div>
                )}


                {/* Match Card */}
                {!loading && (


                    <div className="
        rounded-3xl
        border border-border
        bg-card
        shadow-custom
        p-8
    ">

                        {/* Date */}
                        <div className="text-center text-gray-400">
                            Sat 22 Aug • 11:30
                        </div>

                        {/* Teams */}
                        <div className="grid grid-cols-[1fr_auto_1fr] items-center my-10">

                            <div className="flex flex-col items-center gap-3">
                                <img
                                    className="w-24 h-24"
                                    src={`/logos/${fixture.home_team.logo_url}`}
                                />

                                <h2 className="text-2xl font-bold">
                                    {fixture.home_team.name}
                                </h2>
                            </div>

                            <div className="
                                    rounded-full
                                    border border-border
                                    bg-background
                                    px-6
                                    py-3
                                    font-bold
                                    text-gray-400
                                ">
                                VS
                            </div>

                            <div className="flex flex-col items-center gap-3">
                                <img
                                    className="w-24 h-24"
                                    src={`/logos/${fixture.away_team.logo_url}`}
                                />

                                <h2 className="text-2xl font-bold">
                                    {fixture.away_team.name}
                                </h2>
                            </div>

                        </div>

                        {/* Location */}
                        <div className="text-center text-gray-400 mb-10">
                            {fixture.location}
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

                                <span className="mx-4 text-4xl font-black">
                                    -
                                </span>

                                <PredictionInput
                                    prediction={awayPrediction}
                                    setPrediction={setAwayPrediction}
                                />

                            </div>

                        </div>

                        {/* Submit */}
                        <button
                            className="
                                mt-10
                                w-full
                                rounded-xl
                                bg-secondary
                                py-4
                                font-bold
                                text-black
                                transition
                                hover:brightness-110
                                active:scale-[0.98]
                            "
                            onClick={handleSubmitPrediction}
                        >
                            Save Prediction
                        </button>

                    </div>
                )}
            </div>
        </>
    )
}

export default Fixture;