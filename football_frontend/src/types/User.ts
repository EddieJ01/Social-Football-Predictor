export interface User {
    id: number
    email: string
    username: string | null
    name: string
    points: number | null
}

export interface RegisterUser {
    email: string
    username: string
    name: string
    password: string
    country_code: string
}