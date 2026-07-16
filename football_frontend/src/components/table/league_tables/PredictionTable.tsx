import { useEffect, useState } from "react";

import type { TeamStats } from "../../../types/Team";

import { TableHead, TableRowLive } from "../Table";

import { getPredictedStandings } from "../../../api/teamService";
import LoadingScreen from "../../ux/LoadingScreen";
import ErrorMessageCard from "../../error/ErrorMessageCard";




function PredictionTable() {
    const headers = [
        { label: "Pos", className: "md:table-cell" },
        { label: "Team", className: "md:table-cell" },
        { label: "Pl", className: "hidden md:table-cell" },
        { label: "W", className: "hidden md:table-cell" },
        { label: "D", className: "hidden md:table-cell" },
        { label: "L", className: "hidden md:table-cell" },
        { label: "GF", className: "hidden md:table-cell" },
        { label: "GA", className: "hidden md:table-cell" },
        { label: "GD", className: "hidden md:table-cell" },
        { label: "Pts", className: "md:table-cell" }
    ];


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
    if (error) return (
        <div className="mx-32">
            <ErrorMessageCard message="You must be signed in to view your predicted pl table" />
        </div >
    )


    return (
        <div className="flex 
         flex-col
      bg-surface
      border border-border
      rounded-2xl
      shadow-custom
      p-3 md:p-6
      m-4
      h-[45vh] md:h-auto
         ">
            <div className="
            text-gray-300 
            font-extrabold 
            text-xl md:text-3xl 
            m-3">Predicted PL Table</div>
            <div className="w-full overflow-x-auto">
                <table className="w-full ">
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
        </div>
    )
}

export default PredictionTable;