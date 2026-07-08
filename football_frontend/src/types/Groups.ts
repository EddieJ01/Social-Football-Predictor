import type { User } from "./User"

export interface Group {
    id: number,
    name: string,
    description: string,
    creator: User
    owner: User
    members: User[]
}