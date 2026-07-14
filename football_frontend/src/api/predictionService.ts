import axiosInstance from "./axiosInstance";

import type { Prediction } from "../types/Predictions";

export const getCurrentUserPredictions = async (): Promise<Prediction[]> => {
    try {
        const response = await axiosInstance.get<Prediction[]>(
            "/api/predictions/me"
        );

        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching user predictions');
    }
}

export const getCurrentUserMatchweekPredictions = async (matchweek: number): Promise<Prediction[]> => {
    try {
        const response = await axiosInstance.get<Prediction[]>(
            `/api/predictions/${matchweek}/me`
        );

        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching user predictions');
    }
}