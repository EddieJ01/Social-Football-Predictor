import { StepBack, StepForward } from "lucide-react";
import { useState } from "react";

function MatchWeekControl({ matchweek, setMatchweek }) {

    return (

        <div className="flex justify-between items-center
        border border-border rounded-2xl shadow-custom 
        max-w-6xl
        my-8 mx-auto p-8
        md:text-4xl text-gray-300 font-extrabold
        select-none
        ">

            <StepBack

                className="
                    mx-6
                    w-32
                    h-32    
                    cursor-pointer 
                    text-gray-300 
                    hover:text-secondary
                    hover:shadow-lg
                    hover:-translate-y-1
                    transition-all duration-200 ease-in-out"
                onClick={() => {
                    setMatchweek(matchweek => matchweek - 1)
                }} />
            <div className="mx-4 w-[50%">Matchweek: {matchweek}</div>
            <StepForward

                className="
                    mx-6 
                    w-32
                    h-32
                    cursor-pointer 
                    text-gray-300 h
                    over:text-secondary
                    hover:text-secondary
                    hover:shadow-lg
                    hover:-translate-y-1
                    transition-all duration-200 ease-in-out    
                "
                onClick={() => {
                    setMatchweek(matchweek => matchweek + 1)
                }} />

        </div>
    )
}

export default MatchWeekControl;