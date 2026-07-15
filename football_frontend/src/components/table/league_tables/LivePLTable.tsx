import { useEffect, useState } from "react";

import type { TeamStats } from "../../../types/Team";

import { TableHead, TableRowLive } from "../Table";

import { getLivePLTableStandings } from "../../../api/teamService";
import LoadingScreen from "../../ux/LoadingScreen";



function LivePLTable() {

    const headers = ["Pos", "Team", "Pl", "W", "D", "L", "GF", "GA", "GD", "Pts"]

    // call endpoint to get LIVE results data
    const [teamsLiveStandings, setTeamsLiveStandings] = useState<TeamStats[] | null>(null)

    const [teamsLoading, setTeamsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        getLivePLTableStandings()
            .then((standings) => {
                setTeamsLiveStandings(standings)
            }).catch((err: Error) => {
                setError(err.message)
            }).finally(() => {
                setTeamsLoading(false)
            })
    }, [])

    if (teamsLoading) return <LoadingScreen />
    if (error) return <div>{error}</div>

    return (
        <div className="
        flex 
        flex-col 
        flex-1 items-center 
        bg-surface 
        border 
        border-border 
        rounded-2xl 
        shadow-custom 
        p-2 md:p-6 
        m-2 md:m-6
        my-4
         ">
            <div className="
            text-gray-300 
            font-extrabold 
            text-xl md:text-3xl 
            my-3
            ">Live PL table</div>
            <div className="w-full overflow-x-auto">
                <table className="w-full table-fixed border-collapse ">
                    <TableHead headers={headers} />
                    {teamsLiveStandings && (
                        <tbody>
                            {teamsLiveStandings.map((team) => {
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

export default LivePLTable;