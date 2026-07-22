interface PredictionInputProps {
    prediction: number;
    setPrediction: (React.Dispatch<React.SetStateAction<number>>);
}

function PredictionInput({ prediction, setPrediction }: PredictionInputProps) {
    return (
        <input
            type="number"
            min={0}
            value={prediction}
            onFocus={(e) => e.target.select()}
            onChange={(e) => {
                const value = e.target.value;
                if (value === "" || Number(value) >= 0) {
                    setPrediction(Number(value));
                }
            }}
            className="
                bg-background
                w-20 h-20
                text-2xl
                font-bold
                text-center
                border border-border
                rounded-full
                shadow-custom
                focus:border-secondary
                outline-none
                text-white
                ml-5 mr-5
                [&::-webkit-outer-spin-button]:appearance-none 
             [&::-webkit-inner-spin-button]:appearance-none 
             [&::-webkit-outer-spin-button]:m-0 
             [&::-webkit-inner-spin-button]:m-0
             [-moz-appearance:textfield]
            "
        />
    );
}

export default PredictionInput;