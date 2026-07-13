import { useEffect, useState } from "react";
import type { TeamStats } from "../../../types/Team";
import { TableHead, TableRowLive } from "../Table";
import axios from "axios";




function PredictionTable() {
    const headers = ["Pos", "Team", "Pl", "W", "D", "L", "GF", "GA", "GD", "Pts"]

    // call endpoint to get LIVE results data
    const [predictedStandings, setPredictedStandings] = useState<TeamStats[] | null>(null)
    const [teamsLoading, setTeamsLoading] = useState(true);


    useEffect(() => {
        const fetchPredictedStandings = async () => {
            const token = localStorage.getItem("token");
            const response = await axios.get<TeamStats[]>(
                `/api/teams/predicted/me`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setPredictedStandings(response.data);
            setTeamsLoading(false);
        };
        fetchPredictedStandings();
    }, [])

    // CALL ENDPOINT TO get teams but with predicted results.
    return (
        <div className="flex flex-col flex-1 items-center 
        bg-surface border border-border rounded-2xl shadow-custom 
        p-6 m-6
         ">
            <div className="text-gray-300 font-extrabold text-3xl my-3">Predicted PL Table</div>
            <table className="w-full border-collapse">
                <TableHead headers={headers} />
                {predictedStandings && (
                    <tbody>
                        {predictedStandings.map((team) => {
                            return (
                                <TableRowLive
                                    key={team.id}
                                    team={team}
                                />
                            );
                        })}
                    </tbody>
                )}
            </table>
        </div>
    )
}

export default PredictionTable;