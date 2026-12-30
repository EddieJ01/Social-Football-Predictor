import { useEffect, useState } from "react";

import PredictionCard from "../../components/prediction/PredictionCard";
import MatchWeekControl from "../../components/prediction/MatchWeekControl";

import type { FixtureType } from "../../types/Fixtures";
import type { Prediction } from "../../types/Predictions";

import { getCurrentUserMatchweekPredictions } from "../../api/predictionService";
import { getmatchweekFixtures } from "../../api/fixtureService";
import LoadingScreen from "../../components/ux/LoadingScreen";
import ErrorMessageCard from "../../components/error/ErrorMessageCard";
import { getCurrentMatchweek } from "../../api/utilsService";

interface PredictionWeekProps {
    matchweek: number
    setMatchweek: React.Dispatch<React.SetStateAction<number>>
}

function PredictionWeek({ matchweek, setMatchweek }: PredictionWeekProps) {

    // Get all fixtures for matchweek 1

    const [fixtures, setFixtures] = useState<FixtureType[]>([])
    const [predictions, setPredictions] = useState<Prediction[]>([]);

    const [error, setError] = useState<string | null>(null);
    const [predictionsLoading, setPredictionsLoading] = useState<boolean>(true);
    const [fixturesLoading, setFixturesLoading] = useState<boolean>(true);


    useEffect(() => {
        getCurrentMatchweek()
            .then(setMatchweek)
            .catch((err: Error) => setError(err.message));
    }, [setMatchweek]);

    useEffect(() => {
        let ignore = false;

        getCurrentUserMatchweekPredictions(matchweek)
            .then((data) => { if (!ignore) setPredictions(data); })
            .catch((err: Error) => { if (!ignore) setError(err.message); })
            .finally(() => { if (!ignore) setPredictionsLoading(false); });

        getmatchweekFixtures(matchweek)
            .then((data) => { if (!ignore) setFixtures(data); })
            .catch((err: Error) => { if (!ignore) setError(err.message); })
            .finally(() => { if (!ignore) setFixturesLoading(false); });

        return () => { ignore = true; };
    }, [matchweek]);

    const loading = fixturesLoading || predictionsLoading;

    if (error) return <ErrorMessageCard message="You must be signed in to see your predictions" />
    if (loading) return <LoadingScreen />

    return (
        <div className="flex flex-col items-center">


            <MatchWeekControl matchweek={matchweek} setMatchweek={setMatchweek} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4
            px-8
            w-full max-w-7xl
            items-center mx-auto">
                {fixtures.map((fixture) => {
                    const prediction = predictions.find(
                        (p) => p.fixture.id === fixture.id
                    );
                    return (
                        <PredictionCard
                            key={fixture.id}
                            fixture={fixture}
                            prediction={prediction}
                        />
                    );
                })}
            </div>
        </div>

    );
}

export default PredictionWeek