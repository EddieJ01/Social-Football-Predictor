import { useState } from "react";
import PredictionInput from "../input/PredictionInput";

function TeamPrediction({ className, prediction, setPrediction, teamLogo, teamName, isHome }) {

    console.log(teamLogo)
    return (
        (isHome) ? (
            <div
                className={className}>
                <div className='w-16 text-xs'>{teamName}</div>
                <img className="w-8 h-8" src={teamLogo} />
                <PredictionInput
                    prediction={prediction}
                    setPrediction={setPrediction}
                />
            </div>
        ) : (
            <div
                className={className}>
                <PredictionInput
                    prediction={prediction}
                    setPrediction={setPrediction}
                />
                <img className="w-8 h-8 ml-2 mr-2" src={teamLogo} />
                <div className='w-16 text-xs mr-4'>{teamName}</div>
            </div>

        )
    )

}

export default TeamPrediction