import dayjs from "dayjs";
import { Link } from "react-router";


interface TableRowLeaderboardProps {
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
                <TableData data={username}/>
                <TableData data={numPredictions}/>
                <TableData data={points}/>  
                <TableData data={accuracy}/>  
                <TableData data={correctResults}/>  
                <TableData data={correctScores}/>      
                <TableData data={currentStreak}/>  
            </tr>
        
        );
}

export function TableRowPredictions({ prediction }) {
    const date = dayjs(prediction.fixture.kickoff).format("DD MMMM YYYY");
    
    return (
        <tr className="border-b border-border hover:bg-background_hov/10 transition-colors duration-150 h">
            <TableData data={date} />
            <TableData data={prediction.fixture.home_team.name}/>
            <TableData data={prediction.fixture.away_team.name}/>
            <TableData data={`${prediction.fixture.home_score} - ${prediction.fixture.away_score}`} />
                
            <TableData data={`${prediction.home_score_prediction} - ${prediction.away_score_prediction}`} />
        </tr>
    );
}

export function TableHead({headers}) {
    return (
        <thead>
            <tr className="border-b border-border">
                {headers.map((header) => {
                    return (
                        <th className="text-left text-sm text-secondary font-bold uppercase tracking-wide py-2 px-4">
                            {header}
                        </th>   
                    )
                })}
                
            </tr>
        </thead>
    )
}

function TableData({data}) {
    
    return (
        <td className="text-gray-300 font-bold py-3 px-4">{data}</td>
    )
} 