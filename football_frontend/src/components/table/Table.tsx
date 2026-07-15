import dayjs from "dayjs";
import type { TeamStats } from "../../types/Team";
import type { Prediction } from "../../types/Predictions";

// LEADERBOARD TABLE COMPONENT


interface TableRowLeaderboardProps {
    name: string;
    username: string;
    numPredictions?: number;
    points: number | null;
    accuracy?: number;
    correctResults?: number;
    correctScores?: number;
    currentStreak?: number;
    onClick?: () => void;
}

export function TableRowLeaderboard({
    name,
    username,
    numPredictions,
    points,
    accuracy,
    correctResults,
    correctScores,
    currentStreak,
    onClick,
}: TableRowLeaderboardProps) {
    return (

        <tr onClick={onClick} className="border-b border-border hover:bg-background_hov/10 transition-colors duration-150 cursor-pointer">
            <TableData data={name} />
            <TableData data={username} />
            <TableData data={numPredictions} />
            <TableData data={points} />
            <TableData data={accuracy} />
            <TableData data={correctResults} />
            <TableData data={correctScores} />
            <TableData data={currentStreak} />
        </tr>

    );
}

interface tableRowPredictionProps {
    prediction: Prediction;
}


export function TableRowPredictions({ prediction }: tableRowPredictionProps) {
    const date = dayjs(prediction.fixture.kickoff_date).format("DD MMMM YYYY");

    return (
        <tr className="border-b border-border hover:bg-background_hov/10 transition-colors duration-150 h">
            <TableData data={date} />
            <TableData data={prediction.fixture.home_team.name} />
            <TableData data={prediction.fixture.away_team.name} />
            <TableData data={`${prediction.fixture.home_score} - ${prediction.fixture.away_score}`} />

            <TableData data={`${prediction.home_score_prediction} - ${prediction.away_score_prediction}`} />
        </tr>
    );
}

interface tableRowProps {
    team: TeamStats
}

export function TableRowLive({ team }: tableRowProps) {

    return (
        <tr className="border-b border-border hover:bg-background_hov/10 transition-colors duration-150 ">
            <TableData data={team.pos} className="w-[10%]" />
            <TableData data={team.name} className="w-auto text-left" />
            <TableData data={team.played} className="w-[10%]" />
            <TableData data={team.won} className="w-[10%]" />
            <TableData data={team.drawn} className="w-[10%]" />
            <TableData data={team.lost} className="w-[10%]" />
            <TableData data={team.goals_for} className="hidden md:table-cell" />
            <TableData data={team.goals_against} className="hidden md:table-cell" />
            <TableData data={team.goal_difference} className="hidden md:table-cell" />
            <TableData data={team.points} className="w-[10%]" />
        </tr>
    );
}

interface tableHeadProps {
    headers: string[]
}

export function TableHead({ headers }: tableHeadProps) {
    return (
        <thead>
            <tr className="border-b border-border">
                {headers.map((header) => {
                    return (
                        <th className="
                        text-left
                        text-xs md:text-lg 
                        text-secondary 
                        font-bold 
                        uppercase 
                        tracking-wide 
                        py-2
                        "

                        >
                            {header.toUpperCase()}
                        </th>
                    )
                })}
            </tr>
        </thead >
    )
}

function TableData({ data, className = "" }) {
    return (
        <td
            className={`
                text-gray-300 
                font-bold 
                text-center
                text-sm md:text-base
                py-2 px-1
                md:py-3 md:px-4
                ${className}
            `}
        >
            {data}
        </td>
    )
}