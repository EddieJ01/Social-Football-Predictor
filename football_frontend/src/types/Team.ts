export interface TeamStats {
    id: number;
    pos: number;
    name: string;
    logo_url: string;
    played: number;
    won: number;
    drawn: number
    lost: number
    goals_for: number
    goals_against: number
    goal_difference: number
    points: number
}