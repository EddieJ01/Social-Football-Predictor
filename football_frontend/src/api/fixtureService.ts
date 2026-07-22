import axiosInstance from "./axiosInstance";

import type { FixtureType } from "../types/Fixtures";

export const getFixture = async (fixture_id: number): Promise<FixtureType> => {
    try {
        const response = await axiosInstance.get<FixtureType>(
            `/api/fixtures/${fixture_id}`
        );

        return response.data;

    } catch (error) {
        throw new Error('Error getting fixture');
    }
}

export const getmatchweekFixtures = async (matchweek: number): Promise<FixtureType[]> => {
    try {
        const response = await axiosInstance.get<FixtureType[]>(
            `/api/fixtures/matchweek/${matchweek}`
        );
        return response.data;

    } catch (error) {
        throw new Error('Error getting matchweek fixtures');
    }
}