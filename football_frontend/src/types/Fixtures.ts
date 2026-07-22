export interface Team {
    id: number;
    name: string;
    logo_url: string
}

export interface FixtureType {
    id: number;
    home_team: Team;
    away_team: Team;
    home_score: number | null;
    away_score: number | null;
    matchweek: number;
    kickoff_date: string;
    location: string;
    winner: Team
}