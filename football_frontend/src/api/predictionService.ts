import axiosInstance from "./axiosInstance";

import type { Prediction, predictionCreate } from "../types/Predictions";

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

export const getCurrentUserFixturePrediction = async (fixture_id: number): Promise<Prediction> => {
    try {
        const response = await axiosInstance.get<Prediction>(
            `/api/predictions/fixture/${fixture_id}`
        );

        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching user predictions');
    }
}

export const createPrediction = async (payload: predictionCreate): Promise<Prediction> => {
    try {
        const response = await axiosInstance.post<Prediction>(
            `/api/predictions/create`,
            payload
        );

        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching user predictions');
    }
}

export const updatePrediction = async (payload: predictionCreate): Promise<Prediction> => {
    try {
        const response = await axiosInstance.patch<Prediction>(
            `/api/predictions/update`,
            payload
        );

        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching user predictions');
    }
}


