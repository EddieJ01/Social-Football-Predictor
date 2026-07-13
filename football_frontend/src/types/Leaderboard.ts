import type { UserStats } from "./Stats";
import type { User } from "./User";

export interface Leaderboard {
    user: User,
    user_stats: UserStats
}