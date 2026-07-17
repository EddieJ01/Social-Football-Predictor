import axiosInstance from "./axiosInstance";

import type { RegisterUser, User } from "../types/User";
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

export const loginUser = async (payload: URLSearchParams) => {
    try {
        const response = await axiosInstance.post(
            "/api/users/token",
            payload,
            { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
        );

        return response.data;

    } catch (error) {
        throw new Error('Incorrect Login details');
    }
}

export const registerUser = async (payload: RegisterUser): Promise<User> => {

    try {
        const response = await axiosInstance.post(
            "/api/users/",
            payload
        );

        return response.data;

    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw new Error(
                error.response?.data?.detail ?? error
            );
        }

        throw error;
    }
}
