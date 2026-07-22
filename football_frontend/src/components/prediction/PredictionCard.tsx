
import type { FixtureType } from "../../types/Fixtures";
import type { Prediction } from "../../types/Predictions";

import { Link } from "react-router";
import dayjs from "dayjs";

interface FixtureProps {
    fixture: FixtureType;
    prediction?: Prediction
}

function PredictionCard({ fixture, prediction }: FixtureProps) {

    let hoverBgClass = "";
    if (prediction?.is_correct_score) {
        hoverBgClass = "hover:bg-green-300/30";
    } else if (prediction?.is_correct_result) {
        hoverBgClass = "hover:bg-amber-300/30";
    } else {
        hoverBgClass = "hover:bg-red-300/30";
    }
    const hasResult = fixture.home_score != null; // loose != catches both null and undefined


    return (
        <Link
            to={`/fixture/${fixture.id}`}
            className={`
                block
                rounded-2xl
                border border-border
                bg-background
                shadow-custom
                transition-all duration-200 ease-in-out
                hover:-translate-y-1
                hover:scale-[1.02]
                ${hoverBgClass}
                hover:shadow-lg
            `}
        >
            <div className="p-3 md:p-6 space-y-3 md:space-y-6">
                {/* Date */}
                <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400">
                        {dayjs(fixture.kickoff_date).format("ddd D MMM • HH:mm")}
                    </p>
                    {prediction?.is_correct_score && hasResult && (
                        <span className="rounded-full bg-yellow-500/15 text-green-400 px-3 py-1 text-xs md:text-sm font-semibold">
                            SCORE CORRECT
                        </span>
                    )}
                    {prediction?.is_correct_result && hasResult && (
                        <span className="rounded-full bg-yellow-500/15 text-amber-400 px-3 py-1 text-xs md:text-sm font-semibold">
                            RESULT CORRECT
                        </span>
                    )}
                    {!prediction?.is_correct_result && hasResult && (
                        <span className="rounded-full bg-yellow-500/15 text-red-400 px-3 py-1 text-xs md:text-sm font-semibold">
                            INCORRECT
                        </span>
                    )}
                    {!prediction?.is_correct_result && !hasResult && (
                        <span className="rounded-full bg-yellow-500/15 text-amber-400 px-3 py-1 text-xs md:text-sm font-semibold">
                            TBD
                        </span>
                    )}
                </div>

                {/* Teams */}
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-6">
                    <div className="flex flex-col items-center gap-2 mt-4">
                        <img
                            src={`${import.meta.env.VITE_API_URL}/logos/${fixture.home_team.logo_url}`}
                            alt="Arsenal"
                            className="
                            h-8 md:h-20 
                            w-8 md:w-16"
                        />
                        <p className="font-bold text-sm md:text-lg text-gray-100">
                            {fixture.home_team.name}
                        </p>
                    </div>

                    <div className="rounded-full border border-border bg-card px-5 py-3 text-lg font-bold text-secondary">
                        VS
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <img
                            src={`${import.meta.env.VITE_API_URL}/logos/${fixture.away_team.logo_url}`}
                            alt="Chelsea"
                            className="
                            h-8 md:h-20 
                            w-8 md:w-16"
                        />
                        <p className="font-bold text-xs md:text-lg text-gray-100">
                            {fixture.away_team.name}
                        </p>
                    </div>
                </div>

                {/* Scores */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl border border-border bg-card p-4 text-center">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Your Prediction
                        </p>

                        <p className="text-lg md:text-5xl font-black text-white">
                            {prediction && (
                                <div>
                                    {prediction?.home_score_prediction} - {prediction?.away_score_prediction}
                                </div>
                            )}
                            {!prediction && hasResult && (
                                <span className="rounded-full bg-yellow-500/15 text-red-400 px-3 py-1 text-xs md:text-sm font-semibold">
                                    No Prediction Submitted
                                </span>

                            )}
                            {!prediction && !hasResult && (
                                <span className="rounded-full bg-yellow-500/15 text-neutral-400 px-1 py-2 md:px-3 md:py-2 text-xs md:text-sm font-semibold">
                                    No Prediction yet
                                </span>
                            )}
                        </p>
                    </div>

                    <div className="rounded-xl border border-border bg-card p-4 text-center">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Final Result
                        </p>

                        <p className="text-lg md:text-5xl font-black text-white">
                            {!hasResult && (
                                <span className="rounded-full bg-yellow-500/15 text-neutral-400 px-1 py-2 md:px-3 md:py-2 text-xs md:text-sm font-semibold">
                                    Not yet played
                                </span>
                            )}
                            {hasResult && (
                                <div>
                                    {fixture?.home_score} - {fixture?.away_score}
                                </div>
                            )}
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-border pt-4">
                    <p className="text-sm text-gray-400">
                        Premier League • Matchweek {fixture.matchweek}
                    </p>

                    {prediction?.is_correct_score && (
                        <span className="rounded-full bg-green-500/15 px-3 py-1 text-sm font-semibold text-green-400">
                            + 5 Points
                        </span>
                    )}
                    {prediction?.is_correct_result && (
                        <span className="rounded-full bg-green-500/15 px-3 py-1 text-sm font-semibold text-amber-400">
                            + 3 Points
                        </span>
                    )}

                    {!prediction?.is_correct_result && prediction?.is_submitted && (
                        <span className="rounded-full bg-green-500/15 px-3 py-1 text-sm font-semibold text-red-400">
                            + 0 Points
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
}

export default PredictionCard;