import axiosInstance from "./axiosInstance";

import type { Fixture } from "../types/Fixtures";

export const getFixture = async (fixture_id: number): Promise<Fixture> => {
    try {
        const response = await axiosInstance.get<Fixture>(
            `/api/fixtures/${fixture_id}`
        );

        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching user predictions');
    }
}

export const getmatchweekFixtures = async (matchweek: number): Promise<Fixture[]> => {
    try {
        const response = await axiosInstance.get<Fixture[]>(
            `/api/fixtures/matchweek/${matchweek}`
        );
        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching user predictions');
    }
}