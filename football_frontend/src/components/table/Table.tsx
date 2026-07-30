import dayjs from "dayjs";
import type { TeamStats } from "../../types/Team";
import type { Prediction } from "../../types/Predictions";

// LEADERBOARD TABLE COMPONENT


interface TableRowLeaderboardProps {
    rank: number;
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
    rank,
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

        <tr onClick={onClick} className="border-b 
        border-border 
        hover:bg-background_hov/10 
        transition-colors 
        duration-150 
        cursor-pointer">
            <TableData data={rank} className="" />
            <TableData data={username} className="hidden md:table-cell text-xs " />
            <TableData data={points} className="" />
            <TableData data={numPredictions} className="hidden sm:table-cell text-xs" />
            <TableData data={accuracy} className="hidden sm:table-cell text-xs" />
            <TableData data={correctResults} className="hidden sm:table-cell text-xs" />
            <TableData data={correctScores} className="hidden sm:table-cell text-xs" />
            <TableData data={currentStreak} className="hidden sm:table-cell text-xs" />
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
            <TableData data={team.pos} className="md:table-cell" />
            <TableData data={[team.name, team.logo_url]} className="team-name-logo table-cell" />
            {/* <TableData data={team.name} className="table-cell" /> */}
            <TableData data={team.played} className="hidden md:table-cell" />
            <TableData data={team.won} className="hidden md:table-cell" />
            <TableData data={team.drawn} className="hidden md:table-cell" />
            <TableData data={team.lost} className="hidden md:table-cell" />
            <TableData data={team.goals_for} className="hidden md:table-cell" />
            <TableData data={team.goals_against} className="hidden md:table-cell" />
            <TableData data={team.goal_difference} className="hidden md:table-cell" />
            <TableData data={team.points} className="table-cell" />
        </tr>
    );
}
interface header {
    label: string;
    className: string;
}

interface tableHeadProps {
    headers: header[]
}

export function TableHead({ headers }: tableHeadProps) {
    return (
        <thead>
            <tr className="border-b border-border">
                {headers.map((header) => {
                    return (
                        <th
                            key={header.label}
                            className={`
                            text-left
                            text-xs md:text-sm
                            text-secondary
                            font-bold
                            uppercase
                            tracking-wide
                            py-2
                            px-2
                            ${header.className}
                        `}
                        >
                            {header.label.toUpperCase()}
                        </th>
                    )
                })}
            </tr>
        </thead>
    )
}

interface TableDataProps {
    data: string | string[] | number | null | undefined;
    className?: string
}
function TableData({ data, className = "" }: TableDataProps) {


    if (typeof (data) == "object") {
        return (
            <td
                className={`
                text-gray-300 
                font-bold 
                text-sm md:text-sm
                py-2 md:py-3  
                px-2 md:px-4
                ${className}
                `}
            >
                <img src={`${import.meta.env.VITE_API_URL}logos/${data ? data[1] : ""}`} className="inline h-7 w-6 md:h-12 md:w-10 mx-2" /> {data ? data[0] : ""}
            </td>
        )
    }
    return (
        <td
            className={`
                text-gray-300 
                font-bold 
                ${typeof data === "number" ? "text-center" : "text-left"}
                text-sm md:text-sm
                py-2 md:py-3  
                px-2 md:px-4
                ${className}
            `}
        >
            {data}
        </td>
    )
}