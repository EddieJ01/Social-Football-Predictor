import type { FixtureType } from "./Fixtures";

export interface Prediction {
    id: number;
    fixture: FixtureType;
    user_id: number;
    home_score_prediction: number;
    away_score_prediction: number;
    is_correct_score: boolean;
    is_correct_result: boolean;
    is_submitted: boolean;
}

export interface predictionCreate {
    fixture_id: number
    home_score_prediction: number
    away_score_prediction: number
}