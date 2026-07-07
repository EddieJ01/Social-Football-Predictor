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


import LeaderboardRank from "../../components/leaderboard/LeaderboardRank";
import PredictionsList from "../user/PredictionsList";

function PredictionWeek({ matchweek }) {

    // Get all fixtures for matchweek 1

    const [fixtures, setFixtures] = useState<Fixture[]>([])
    const [error, setError] = useState<string | null>(null);

    async function fetchFixtures() {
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
        }
    }

    useEffect(() => {
        fetchFixtures();
    }, []);

    if (error) return <div>{error}</div>

    // FOR NOW JUST SETTING TO THE FIRST FIXTURE
    return (
        <>
            <div className="flex mt-10">
                <div className="flex flex-col justify-between mx-4 mt-4">
                    {
                        fixtures.map((fixture) => {
                            return (
                                <FixtureCard key={fixture.id} fixture={fixture} />
                            )
                        })
                    }
                </div>
                <div className="flex">
                    <LeaderboardRank />
                    <PredictionsList />
                    
                </div>
            </div>
        </>
    );
}

export default PredictionWeek