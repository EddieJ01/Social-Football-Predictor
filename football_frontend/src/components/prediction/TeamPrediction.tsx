import PredictionInput from "../input/PredictionInput";

function TeamPrediction({prediction, setPrediction, teamLogo, teamName}) {
    return (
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
}

export default TeamPrediction