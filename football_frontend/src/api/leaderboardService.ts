import type { Leaderboard } from "../types/Leaderboard";
import axiosInstance from "./axiosInstance";


export const getGlobalLeaderboard = async (): Promise<Leaderboard[]> => {
    try {
        const response = await axiosInstance.get<Leaderboard[]>(
            `/api/leaderboard/global`
        );
        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching global leaderboard');
    }
}

export const getNationalLeaderboard = async (): Promise<Leaderboard[]> => {
    try {
        const response = await axiosInstance.get<Leaderboard[]>(
            `/api/leaderboard/national`
        );
        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching national leaderboard');
    }
}

export const getGroupLeaderboard = async (group_id: number): Promise<Leaderboard[]> => {
    try {
        const response = await axiosInstance.get<Leaderboard[]>(
            `/api/leaderboard/group/${group_id}`
        );
        console.log(response.data)
        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching group leaderboard');
    }
}