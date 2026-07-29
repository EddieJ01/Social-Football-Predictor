import type { JoinGroupRequest } from "../pages/group/MyGroups";
import type { DeleteGroupResponse, DeleteMemberResponse, Group, GroupCreate } from "../types/Groups";
import axiosInstance from "./axiosInstance";



export const createGroup = async (payload: GroupCreate): Promise<Group> => {
    try {
        const response = await axiosInstance.post<Group>(
            `/api/groups/`,
            payload
        );
        return response.data;

    } catch (error) {
        throw new Error('Error Creating group');
    }
}

export const getCurrentUserGroups = async (): Promise<Group[]> => {
    try {
        const response = await axiosInstance.get<Group[]>(
            `/api/groups/me`
        );

        return response.data;
    } catch (error) {
        throw new Error('Error getting current users groups');
    }
}

export const getGroup = async (group_id: number): Promise<Group> => {
    try {
        const response = await axiosInstance.get<Group>(
            `/api/groups/${group_id}`
        );

        return response.data;
    } catch (error) {
        throw new Error('Error getting group');
    }
}

export const joinGroup = async (payload: JoinGroupRequest): Promise<Group> => {

    try {
        const response = await axiosInstance.post<Group>(
            `/api/groups/join`,
            payload
        );

        return response.data;
    } catch (error) {
        throw new Error('Error joining group');
    }
}

export const deleteGroup = async (group_id: number): Promise<DeleteGroupResponse> => {

    try {
        const response = await axiosInstance.delete<DeleteGroupResponse>(
            `/api/groups/delete/${group_id}`
        );

        return response.data;
    } catch (error) {
        throw new Error('Error joining group');
    }
}

export const leaveGroup = async (user_id: number, group_id: number): Promise<DeleteMemberResponse> => {

    try {
        const response = await axiosInstance.delete<DeleteMemberResponse>(
            `/api/groups/${user_id}/leave`,
            {
                params: { group_id }
            }
        );

        return response.data;
    } catch (error) {
        throw new Error('Error joining group');
    }
}

export const updateInviteCode = async (group_id: number): Promise<Group> => {
    try {
        const response = await axiosInstance.patch<Group>(
            `/api/groups/${group_id}/invite_code`
        );

        return response.data;
    } catch (error) {
        throw new Error("Error Changing Invite code");
    }
}

