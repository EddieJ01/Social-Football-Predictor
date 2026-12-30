import axiosInstance from "./axiosInstance";

export const getCurrentMatchweek = async (): Promise<number> => {
    try {
        const response = await axiosInstance.get(
            `/api/utils/matchweek`
        );
        console.log(response);
        return response.data;
    } catch (error) {
        throw new Error('Unexpected error fetching current matchweek');
    }
}