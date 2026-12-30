import { StepBack, StepForward } from "lucide-react";
import MatchweekInput from "../input/MatchweekInput";

interface MatchWeekControlProps {
    matchweek: number
    setMatchweek: React.Dispatch<React.SetStateAction<number>>
}

function MatchWeekControl({ matchweek, setMatchweek }: MatchWeekControlProps) {

    return (

        <div className="flex justify-between items-center md:w-[100%] 
        border border-border 
        text-center
        rounded-2xl 
        shadow-custom 
        max-w-6xl
        my-8 mx-8  
        p-3 md:p-8
        md:text-4xl text-gray-300 font-extrabold
        select-none
        ">

            <StepBack

                className="
                    mx-6
                    w-12 md:w-16
                    h-12 md:h-16
                    cursor-pointer
                    text-gray-300
                    md:hover:text-secondary
                    active:scale-95
                    transition-all duration-200"
                onClick={() => {
                    if (matchweek != 1) {
                        setMatchweek(matchweek => matchweek - 1)
                    }
                }} />
            <div className="mx-4 w-[50%]">
                Matchweek 
                <MatchweekInput matchweek={matchweek} setMatchweek={setMatchweek} />
            </div>
            
            <StepForward

                className="
                    mx-6
                    w-12 md:w-16
                    h-12 md:h-16
                    cursor-pointer
                    text-gray-300
                    md:hover:text-secondary
                    active:scale-95
                    transition-all duration-20    
                "
                onClick={() => {
                    setMatchweek(matchweek => matchweek + 1)
                }} />

        </div>
    )
}

export default MatchWeekControl;