import axiosInstance from "./axiosInstance";

import type { TeamStats } from "../types/Team";

export const getLivePLTableStandings = async (): Promise<TeamStats[]> => {
    try {
        const response = await axiosInstance.get<TeamStats[]>(
            "/api/teams/teams"
        );

        return response.data;

    } catch (error) {
        throw new Error('error getting live standings');
    }
}

export const getPredictedStandings = async (): Promise<TeamStats[]> => {
    try {
        const response = await axiosInstance.get<TeamStats[]>(
            "/api/teams/predicted/me"
        );

        return response.data;

    } catch (error) {
        throw new Error('Erro getting predicted standings');
    }
}
