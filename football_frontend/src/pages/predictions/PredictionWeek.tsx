// THIS PAGE IS TO SHOW ALL THE FIXTURES ON A CERTAIN MATCHWEEK
//  EACH INDIVIDUAL FIXTURE IS ITS OWN FIXTURE COMPONENT

// need to fetch all fixtures and related data for specific matchweek
// TODO - Update fixtures table to have a matchweek column

// for each returned fixture - map it to a new component
// For each Fixture component pass a FixtureResponse object prop

import { useEffect, useState } from "react";
import FixtureCard from "../../components/fixtures/FixtureCard";
import Leaderboard from "../../components/leaderboard/Leaderboard";

import type { Fixture } from "../../types/Fixtures";
import axios from "axios";

import './PredictionWeek.css'
import ProfilePage from "../user/Profile";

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
            <div className="page-container">

                <div className="fixtures-container">
                    {
                        fixtures.map((fixture) => {
                            
                            return (
                                <FixtureCard key={fixture.id} fixture={fixture} />
                            )
                        })
                    }
                </div>
                <div className="data-container">
                    <div className="leaderboard-container">
                        <Leaderboard />
                    </div>
                
                    <div className="profile-stats-container">
                        <ProfilePage />
                    </div>
                </div>
            </div>
        </>
    );
}

export default PredictionWeek