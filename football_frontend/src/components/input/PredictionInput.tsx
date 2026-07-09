import { useState } from "react";

function PredictionInput({prediction, setPrediction}) {
    const [localValue, setLocalValue] = useState(prediction ?? 0); // State for just hte input, not the initial prediction value for when the page loads
    
    const handleChange = (e) => {
        const value = Number(e.target.value);
        setLocalValue(value);
        setPrediction(value); // propagate up to parent, if parent needs it
    };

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
            value={localValue}
            onChange={handleChange}
        />
    )
}

export default PredictionInput;