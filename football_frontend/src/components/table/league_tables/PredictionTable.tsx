import { useEffect, useState } from "react";

import type { TeamStats } from "../../../types/Team";

import { TableHead, TableRowLive } from "../Table";

import { getPredictedStandings } from "../../../api/teamService";
import LoadingScreen from "../../ux/LoadingScreen";




function PredictionTable() {
    const headers = ["Pos", "Team", "Pl", "W", "D", "L", "GF", "GA", "GD", "Pts"]


    const [predictedStandings, setPredictedStandings] = useState<TeamStats[] | null>(null)

    const [teamsLoading, setTeamsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        getPredictedStandings()
            .then((standings) => {
                setPredictedStandings(standings)
            }).catch((err: Error) => {
                setError(err.message)
            }).finally(() => {
                setTeamsLoading(false)
            })
    }, [])

    if (teamsLoading) return <LoadingScreen />
    if (error) return <div>{error}</div>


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