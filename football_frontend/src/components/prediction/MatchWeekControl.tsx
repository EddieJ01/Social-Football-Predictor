import { StepBack, StepForward } from "lucide-react";
import { useState } from "react";

function MatchWeekControl({matchweek, setMatchweek}) {
    
    return (

        <div className="flex justify-center items-center">
            
            <StepBack color="white"  className="cursor-pointer" onClick={() => {
                setMatchweek(matchweek => matchweek - 1)
            }} />
            <div className="mx-4">Matchweek: {matchweek}</div>
            <StepForward color="white" className="cursor-pointer" onClick={ () => {
                setMatchweek(matchweek => matchweek + 1)
            }}/>

        </div>
    )
}

export default MatchWeekControl;