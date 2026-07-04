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

            console.log(response.data);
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
                            console.log(fixture);
                            return (
                                <FixtureCard key={fixture.id} fixture={fixture} />
                            )
                        })
                    }
                </div>
                <div className="data-container">
                    <div className="leaderboard-container">
                        <table>
                            <tr>
                                <th>Company</th>
                                <th>Contact</th>
                                <th>Country</th>
                            </tr>
                            <tr>
                                <td>Alfreds Futterkiste</td>
                                <td>Maria Anders</td>
                                <td>Germany</td>
                            </tr>
                            <tr>
                                <td>Centro comercial Moctezuma</td>
                                <td>Francisco Chang</td>
                                <td>Mexico</td>
                            </tr>
                            <tr>
                                <td>Ernst Handel</td>
                                <td>Roland Mendel</td>
                                <td>Austria</td>
                            </tr>
                            <tr>
                                <td>Island Trading</td>
                                <td>Helen Bennett</td>
                                <td>UK</td>
                            </tr>
                            <tr>
                                <td>Laughing Bacchus Winecellars</td>
                                <td>Yoshi Tannamuri</td>
                                <td>Canada</td>
                            </tr>
                            <tr>
                                <td>Magazzini Alimentari Riuniti</td>
                                <td>Giovanni Rovelli</td>
                                <td>Italy</td>
                            </tr>
                        </table>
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