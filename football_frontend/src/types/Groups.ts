import type { User } from "./User"

export interface Group {
    id: number,
    name: string,
    description: string,
    creator: User
    owner: User
    members: User[]
    invite_code: string
}

interface GroupMemberInput {
    user_id: number;
}

export interface GroupCreate {
    name: string;
    description: string;
    initial_members: GroupMemberInput[];
}