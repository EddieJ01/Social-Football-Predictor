import axiosInstance from "./axiosInstance";

import type { User } from "../types/User";
import axios from "axios";

export const getCurrentUser = async (): Promise<User> => {
    try {
        const response = await axiosInstance.get<User>(
            "/api/users/me"
        );

        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching user');
    }
}

export const getSpecificUser = async (user_id: number): Promise<User> => {
    try {
        const response = await axiosInstance.get<User>(
            `/api/users/${user_id}`
        );

        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching user');
    }
}

export const getAllUsers = async (): Promise<User[]> => {
    try {
        const response = await axiosInstance.get<User[]>(
            "/api/users/all"
        );

        return response.data;

    } catch (error) {
        throw new Error('Unexpected error fetching users');
    }
}