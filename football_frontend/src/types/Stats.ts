import type { Team } from "./Fixtures"

export interface UserStats {
    user_id: number
    best_rank: number
    number_predictions: number
    number_correct_result_predictions: number
    number_correct_score_predictions: number
    avg_accuracy: number
    avg_points_per_game: number
    longest_streak: number
    current_streak: number
    best_week: number
    worst_week: number
    best_team: Team
    worst_team: Team
    current_rank: number

}