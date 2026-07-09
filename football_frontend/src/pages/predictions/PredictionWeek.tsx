// THIS PAGE IS TO SHOW ALL THE FIXTURES ON A CERTAIN MATCHWEEK
//  EACH INDIVIDUAL FIXTURE IS ITS OWN FIXTURE COMPONENT

// need to fetch all fixtures and related data for specific matchweek
// TODO - Update fixtures table to have a matchweek column

// for each returned fixture - map it to a new component
// For each Fixture component pass a FixtureResponse object prop

import { useEffect, useState } from "react";
import FixtureCard from "../../components/fixtures/FixtureCard";


import type { Fixture } from "../../types/Fixtures";
import axios from "axios";

import PredictionsList, { type Prediction } from "../user/PredictionsList";
import MatchWeekControl from "../../components/prediction/MatchWeekControl";

function PredictionWeek({ matchweek, setMatchweek }) {

    // Get all fixtures for matchweek 1

    const [fixtures, setFixtures] = useState<Fixture[]>([])
    const [predictions, setPredictions] = useState<Prediction[]>([]);

    const [error, setError] = useState<string | null>(null);
    const [predictionsLoading, setPredictionsLoading] = useState<boolean>(true);
    const [fixturesLoading, setFixturesLoading] = useState<boolean>(true);

    

    useEffect(() => {
        const fetchPredictions = async () => {
            const token = localStorage.getItem("token");
            if (!token) return;

            const response = await axios.get<Prediction[]>(
                    `/api/predictions/${matchweek}/me`, 
                    {
                        headers: { Authorization: `Bearer ${token}` }
                    }
            );
            setPredictions(response.data);
            console.log(response.data)
            setPredictionsLoading(false);
        };
        fetchPredictions();

    }, [matchweek]);

    useEffect(() => {
        const fetchFixtures = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await axios.get(
                    `/api/fixtures/${matchweek}`,
                    {
                        headers: { Authorization: `Bearer ${token}` }
                    }
                )

                
                setFixtures(response.data);
            } catch (err) {
                setError(`Failed to load fixtures for matchweek ${matchweek}`)
            } finally {
                setFixturesLoading(false);
            }
        }
        fetchFixtures();

    }, [matchweek])

    if (error) return <div>{error}</div>
    if (predictionsLoading && fixturesLoading) {
        return <div className="loading">Loading</div>;
    }

    return (
        <>
            <div className="flex mt-10 justify-evenly">
                <div className="flex flex-col mx-4 mt-4">
                    {fixtures.map((fixture) => {
                        const prediction = predictions.find(
                            (p) => p.fixture.id === fixture.id
                        );

                        return (
                            <FixtureCard
                            key={fixture.id}
                            fixture={fixture}
                            prediction={prediction}
                            />
                        );
                    })}
                    <MatchWeekControl matchweek={matchweek} setMatchweek={setMatchweek} />
                </div>
            </div>
        </>
    );
}

export default PredictionWeek