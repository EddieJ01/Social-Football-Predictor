import { StepBack, StepForward } from "lucide-react";
import { useState } from "react";

function MatchWeekControl() {
    
    const [matchweek, setMatchweek] = useState(1); // TODO CHANGE default to current week
    return (

        <div className="container">
            
            <StepBack />
            <div className="matchweek">Matchweek: {matchweek}</div>
            <StepForward />

        </div>
    )
}

export default MatchWeekControl;