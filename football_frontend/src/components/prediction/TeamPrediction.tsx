import { useState } from "react";
import PredictionInput from "../input/PredictionInput";

function TeamPrediction({ prediction, setPrediction, teamLogo, teamName, isHome }) {

    console.log(teamLogo)
    return (
        (isHome) ? (
            <div
                className="flex items-center justify-start">
                <div className='w-16 text-xs mr-4'>{teamName}</div>
                <img className="w-8 h-8 ml-2 mr-2" src={teamLogo} />
                <PredictionInput
                    prediction={prediction}
                    setPrediction={setPrediction}
                />
            </div>
        ) : (
            <div
                className="flex items-center justify-start">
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