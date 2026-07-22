import { useEffect, useState } from "react";
import { getGlobalPosition, getGroupPosition, getNationalPosition, type UserPosition } from "../../../api/positionService";
import LoadingScreen from "../../ux/LoadingScreen";
import ErrorMessageCard from "../../error/ErrorMessageCard";

interface PositionSummaryProps {
    scope: string | null;
    group_id: number | null;
}

function PositionSummary({ scope, group_id }: PositionSummaryProps) {

    const [rank, setRank] = useState<number | null>(null)

    const [positionLoading, setPositionLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    console.log(scope)

    useEffect(() => {
        const fetchPosition = async (): Promise<UserPosition | undefined> => {
            switch (scope) {
                case "global":
                    return await getGlobalPosition();
                case "national":
                    return await getNationalPosition();
                case "group":
                    if (group_id) {
                        return await getGroupPosition(group_id);
                    }
                    return undefined
                default:
                    return undefined
            }
        };
        fetchPosition()
            .then((position) => {
                if (!position) {
                    return;
                }

                setRank(position.position ?? null)
            }).catch((err: Error) => {
                setError(err.message)
            }).finally(() => {
                setPositionLoading(false);
            })
    }, [scope, group_id])


    if (positionLoading) return <LoadingScreen />
    if (error) return <ErrorMessageCard message="Error Registering user - please try again" />


    return (
        <div className="mb-4 text-xl">
            Position: {rank}
        </div>
    )
}
export default PositionSummary;