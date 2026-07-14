import axiosInstance from "./axiosInstance";

import type { UserStats } from "../types/Stats";
import type { User } from "../types/User";

export const getCurrentUserStats = async (): Promise<UserStats> => {
    try {
        const response = await axiosInstance.get<UserStats>(
            "/api/stats/me"
        );

        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching user');
    }
}
export const getUserStats = async (user: User): Promise<UserStats> => {
    try {
        const response = await axiosInstance.get<UserStats>(
            `/api/stats/${user.id}`
        );

        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching user');
    }
}