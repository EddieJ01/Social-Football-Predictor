import { useState } from "react";

function PredictionInput({prediction, setPrediction}) {


    return(
        <input
            type="number"
            className="prediction-input bg-background w-12 h-12 text-2xl font-bold text-center
            border border-border rounded-full shadow-custom focus:border-secondary outline-none
            ml-5 mr-5 text-white [&::-webkit-outer-spin-button]:appearance-none 
             [&::-webkit-inner-spin-button]:appearance-none 
             [&::-webkit-outer-spin-button]:m-0 
             [&::-webkit-inner-spin-button]:m-0
             [-moz-appearance:textfield]"
            value={prediction}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                const val = e.target.value === "" ? "" : parseInt(e.target.value, 10)
                setPrediction(val);
            }}
        />
    )
}

export default PredictionInput;