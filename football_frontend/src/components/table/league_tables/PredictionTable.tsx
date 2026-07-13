import type { TeamStats } from "../../../types/Team";
import { TableHead, TableRowLive } from "../Table";

interface StandingsProps {
    teams: TeamStats[]
}


function PredictionTable({ teams }: StandingsProps) {
    const headers = ["Pos", "Team", "Pl", "W", "D", "L", "GF", "GA", "GD", "Pts"]

    // CALL ENDPOINT TO get teams but with predicted results.
    return (
        <div className="bg-surface border border-border rounded-2xl shadow-custom p-6 mt-4">
            <table className="w-full border-collapse">
                <TableHead headers={headers} />
                <tbody>
                    {teams.map((team) => {
                        return (
                            <TableRowLive
                                key={team.id}
                                team={team}
                            />
                        );
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default PredictionTable;