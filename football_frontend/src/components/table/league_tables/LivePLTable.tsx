import { useEffect, useState } from "react";
import type { TeamStats } from "../../../types/Team";
import { TableHead, TableRowLive } from "../Table";
import axios from "axios";



function LivePLTable() {

    const headers = ["Pos", "Team", "Pl", "W", "D", "L", "GF", "GA", "GD", "Pts"]

    // call endpoint to get LIVE results data
    const [teamsLiveStandings, setTeamsLiveStandings] = useState<TeamStats[] | null>(null)
    const [teamsLoading, setTeamsLoading] = useState(true);


    useEffect(() => {
        const fetchLiveTeamStandings = async () => {
            const response = await axios.get<TeamStats[]>(
                `/api/teams/teams`
            );
            setTeamsLiveStandings(response.data);
            setTeamsLoading(false);
        };
        fetchLiveTeamStandings();
    }, [])

    return (
        <div className="flex flex-col flex-1 items-center 
        bg-surface border border-border rounded-2xl shadow-custom 
        p-6 m-6
         ">
            <div className="text-gray-300 font-extrabold text-3xl my-3">Live PL table</div>
            <table className="w-full border-collapse">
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
    )
}

export default LivePLTable;