import axiosInstance from "./axiosInstance";

export interface UserPosition {
    user_id: number
    position: number | null
    points: number
    scope: string
}

export const getGroupPosition = async (group_id: number): Promise<UserPosition> => {
    try {
        const response = await axiosInstance.get<UserPosition>(
            `/api/position/groups/${group_id}`
        );

        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching user');
    }
}

export const getNationalPosition = async (): Promise<UserPosition> => {
    try {
        const response = await axiosInstance.get<UserPosition>(
            `/api/position/national`
        );

        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching user');
    }
}

export const getGlobalPosition = async (): Promise<UserPosition> => {
    try {
        const response = await axiosInstance.get<UserPosition>(
            `/api/position/global`
        );

        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching user');
    }
}