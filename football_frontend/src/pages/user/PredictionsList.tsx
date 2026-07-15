import { TableHead, TableRowPredictions } from "../../components/table/Table";
import type { Prediction } from "../../types/Predictions";

interface PredictionsListProps {
    predictions: Prediction[]
}

function PredictionsList({ predictions }: PredictionsListProps) {

    const headers = [
        { label: "Kickoff", className: "" },
        { label: "Home", className: "" },
        { label: "Away", className: "" },
        { label: "Result", className: "" },
        { label: "Prediction", className: "" },
    ];

    return (
        <div className="hidden md:flex flex-col bg-surface border border-border rounded-2xl shadow-custom p-8 mr-4 mt-4 w-full">
            <div className="hidden md:flex items-center">
                <div className="table-title mr-2">Recent Predictions</div>
                <div className="ml-2 bg-secondary font-semibold rounded-2xl text-black 
            p-2 mt-2 mb-2 shadow-[0_0_4px_rgba(0,0,0,0.1)] shadow-white
            hover:-translate-y-1 transition-transform duration-100 ease-in cursor-pointer">See All</div>
            </div>
            <table className="w-full border-collapse">
                <TableHead headers={headers} />

                <tbody>
                    {predictions.map((prediction) => (
                        <PredictionItem key={prediction.id} prediction={prediction} />
                    ))}
                </tbody>
            </table>
        </div>
    );
}


interface PredictionItemProps {
    prediction: Prediction;
}

function PredictionItem({ prediction }: PredictionItemProps) {
    return (
        <TableRowPredictions prediction={prediction}></TableRowPredictions>
    );
}

export default PredictionsList