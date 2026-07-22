import { useState, useEffect } from "react";

import UserStats from "../../components/user/stats/UserStats";
import ProfileSummary from "../../components/user/ProfileSummary";
import PredictionsList from "./PredictionsList";

import type { User } from "../../types/User";
import type { Prediction } from "../../types/Predictions";

import { getCurrentUser } from "../../api/userService";
import { getCurrentUserPredictions } from "../../api/predictionService";
import LoadingScreen from "../../components/ux/LoadingScreen";
import ErrorMessageCard from "../../components/error/ErrorMessageCard";


function ProfilePage() {
    const [user, setUser] = useState<User | null>(null);
    const [predictions, setPredictions] = useState<Prediction[]>([]);

    const [userLoading, setUserLoading] = useState<boolean>(true);
    const [predictionsLoading, setPredictionsLoading] = useState<boolean>(true);

    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        getCurrentUserPredictions()
            .then((predictions) => {
                setPredictions(predictions)
            }).catch((err: Error) => {
                setError(err.message)
            }).finally(() => {
                setPredictionsLoading(false)
            })

        getCurrentUser()
            .then((user) => {
                setUser(user)
            }).catch((err: Error) => {
                setError(err.message)
            }).finally(() => {
                setUserLoading(false);
            })
    }, []);

    const loading = userLoading || predictionsLoading;

    // 7. Conditional rendering based on state
    if (loading) return <LoadingScreen />;
    if (error) return <ErrorMessageCard message="You must be signed in to view your profile" />

    // 8. Main JSX return
    return (
        <>
            <div className="page-container flex flex-col max-w-[50%] mx-auto">
                <div className="flex flex-col items-center w-full">
                    <ProfileSummary user={user} />
                </div>
                <div className="flex flex-col w-full">
                    <UserStats user={user} />
                    <PredictionsList predictions={predictions} />
                </div>
            </div>

        </>
    );
}

export default ProfilePage;