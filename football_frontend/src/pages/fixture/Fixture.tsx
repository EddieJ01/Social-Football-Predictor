import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import PredictionInput from "../../components/input/PredictionInput";
import dayjs from "dayjs";


function Fixture() {

    const { fixture_id } = useParams();

    const [fixture, setFixture] = useState(null);
    const [prediction, setPrediction] = useState(null);

    const [homePrediction, setHomePrediction] = useState(0);
    const [awayPrediction, setAwayPrediction] = useState(0);

    const [loading, setLoading] = useState(true);
    const [submitted, setSubmitted] = useState(false);

    const navigate = useNavigate();


    useEffect(() => {

        async function fetchData() {

            try {
                const token = localStorage.getItem("token")
                const [
                    fixtureResponse,
                    predictionResponse
                ] = await Promise.all([
                    axios.get(`/api/fixtures/${fixture_id}`),
                    axios.get(
                        `/api/predictions/fixture/${fixture_id}`,
                        {
                            headers: {
                                Authorization: `Bearer ${token}`
                            }
                        }).catch((err) => {
                            if (err.response?.status === 404) {
                                return null;
                            }
                            throw err; // re-throw anything that isn't the expected "no prediction" case
                        })
                ]);


                setFixture(fixtureResponse.data);

                if (predictionResponse) {
                    setPrediction(predictionResponse.data);
                    if (predictionResponse.data) {
                        setHomePrediction(
                            predictionResponse.data.home_score_prediction ?? 0
                        );

                        setAwayPrediction(
                            predictionResponse.data.away_score_prediction ?? 0
                        );
                    }
                }

                // Populate inputs with existing prediction


            } catch (err) {

                console.log("Failed loading fixture data", err);

            } finally {

                setLoading(false);

            }

        }


        fetchData();

    }, [fixture_id]);



    const handleSubmitPrediction = async () => {

        try {
            const token = localStorage.getItem("token");
            const payload = {
                fixture_id: Number(fixture_id),
                home_score_prediction: homePrediction,
                away_score_prediction: awayPrediction
            };

            await axios.post(
                "/api/predictions/create",
                payload,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setSubmitted(true);
            navigate("/predictions")
        } catch (err) {
            console.log("Error submitting prediction", err);
        }

    };
    const handleEditPrediction = async () => {

        try {
            const token = localStorage.getItem("token");
            const payload = {
                fixture_id: Number(fixture_id),
                home_score_prediction: homePrediction,
                away_score_prediction: awayPrediction
            };

            await axios.patch(
                '/api/predictions/update',
                payload,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            navigate("/predictions")

        } catch (err) {
            console.log("Error submitting prediction", err);
        }

    };

    if (loading) {
        return (
            <div className="loading text-center mt-20">
                Loading...
            </div>
        );
    }

    if (!fixture) {
        return (
            <div className="text-center mt-20">
                Fixture not found
            </div>
        );
    }

    return (

        <div className="max-w-2xl mx-auto mt-12">
            <div
                className="
                    rounded-3xl
                    border border-border
                    bg-card
                    shadow-custom
                    p-8
                "
            >
                {/* Date */}

                <div className="
                    text-center
                    text-gray-400
                    mb-8
                ">
                    {dayjs(fixture.kickoff_date)
                        .format("ddd D MMM • HH:mm")
                    }
                </div>
                {/* Teams */}

                <div className="
                    grid
                    grid-cols-[1fr_auto_1fr]
                    items-center
                    my-10
                ">
                    <div className="
                        flex
                        flex-col
                        items-center
                        gap-3
                    ">

                        <img
                            className="w-24 h-24"
                            src={`/logos/${fixture.home_team.logo_url}`}
                            alt={fixture.home_team.name}
                        />

                        <h2 className="text-2xl font-bold">
                            {fixture.home_team.name}
                        </h2>

                    </div>
                    <div
                        className="
                            rounded-full
                            border border-border
                            bg-background
                            px-6 py-3
                            font-bold
                            text-gray-400
                        "
                    >
                        VS
                    </div>
                    <div className="
                        flex
                        flex-col
                        items-center
                        gap-3
                    ">

                        <img
                            className="w-24 h-24"
                            src={`/logos/${fixture.away_team.logo_url}`}
                            alt={fixture.away_team.name}
                        />

                        <h2 className="text-2xl font-bold">
                            {fixture.away_team.name}
                        </h2>
                    </div>
                </div>
                {/* Location */}

                <div className="
                    text-center
                    text-gray-400
                    mb-10
                ">
                    {fixture.location}
                </div>
                {/* Prediction */}

                <div className="
                    flex
                    flex-col
                    items-center
                    gap-6
                ">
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

                        <span className="
                            mx-4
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

                {prediction ? (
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
                        onClick={handleEditPrediction}
                    >Edit Prediction</button>
                ) : (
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

                        {submitted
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