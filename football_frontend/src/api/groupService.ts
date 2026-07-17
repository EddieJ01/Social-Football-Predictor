import type { JoinGroupRequest } from "../pages/group/MyGroups";
import type { Group, GroupCreate } from "../types/Groups";
import axiosInstance from "./axiosInstance";



export const createGroup = async (payload: GroupCreate): Promise<Group> => {
    try {
        const response = await axiosInstance.post<Group>(
            `/api/groups/`,
            payload
        );
        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching user predictions');
    }
}

export const getCurrentUserGroups = async (): Promise<Group[]> => {
    try {
        const response = await axiosInstance.get<Group[]>(
            `/api/groups/me`
        );

        return response.data;
    } catch (error) {
        throw new Error('Unexpected error fetching user predictions');
    }
}

export const getGroup = async (group_id: number): Promise<Group> => {
    try {
        const response = await axiosInstance.get<Group>(
            `/api/groups/${group_id}`
        );

        return response.data;
    } catch (error) {
        throw new Error('Unexpected error fetching user predictions');
    }
}



export const joinGroup = async (payload: JoinGroupRequest): Promise<Group> => {
    console.log(payload)
    try {
        const response = await axiosInstance.post<Group>(
            `/api/groups/join`,
            payload
        );

        return response.data;
    } catch (error) {
        throw new Error('Unexpected error fetching user predictions');
    }
}