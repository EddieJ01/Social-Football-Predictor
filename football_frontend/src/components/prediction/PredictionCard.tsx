
import type { Fixture } from "../../types/Fixtures";
import type { Prediction } from "../../types/Predictions";

import { Link } from "react-router";
import dayjs from "dayjs";

interface FixtureProps {
    fixture: Fixture;
    prediction?: Prediction
}

function PredictionCard({ fixture, prediction }: FixtureProps) {


    return (
        <Link
            to={`/fixture/${fixture.id}`}
            className="
                block
                rounded-2xl
                border border-border
                bg-background
                shadow-custom
                transition-all duration-200 ease-in-out
                hover:-translate-y-1
                hover:scale-[1.02]
                hover:border-secondary/50
                hover:bg-secondary/10
                hover:shadow-lg
            "
        >
            <div className="p-6 space-y-6">
                {/* Date */}
                <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400">
                        {dayjs(fixture.kickoff_date).format("ddd D MMM • HH:mm")}
                    </p>
                    <span className="rounded-full bg-yellow-500/15 text-yellow-400 px-3 py-1 text-sm font-semibold">
                        TBD
                    </span>
                </div>

                {/* Teams */}
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-6">
                    <div className="flex flex-col items-center gap-2">
                        <img
                            src={`/logos/${fixture.home_team.logo_url}`}
                            alt="Arsenal"
                            className="h-16 w-16"
                        />
                        <p className="font-bold text-lg text-gray-100">
                            {fixture.home_team.name}
                        </p>
                    </div>

                    <div className="rounded-full border border-border bg-card px-5 py-3 text-sm font-bold text-gray-400">
                        VS
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <img
                            src={`/logos/${fixture.away_team.logo_url}`}
                            alt="Chelsea"
                            className="h-16 w-16"
                        />
                        <p className="font-bold text-lg text-gray-100">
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

                        <p className="text-5xl font-black text-white">
                            {prediction && (
                                <div>
                                    {prediction?.home_score_prediction} - {prediction?.away_score_prediction}
                                </div>
                            )}
                            {!prediction && (
                                <span className="rounded-full bg-yellow-500/15 text-yellow-400 px-3 py-1 text-sm font-semibold">
                                    Pending
                                </span>

                            )}
                        </p>
                    </div>

                    <div className="rounded-xl border border-border bg-card p-4 text-center">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Final Result
                        </p>

                        <p className="text-5xl font-black text-white">
                            <span className="rounded-full bg-yellow-500/15 text-yellow-400 px-3 py-1 text-sm font-semibold">
                                Pending
                            </span>
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-border pt-4">
                    <p className="text-sm text-gray-400">
                        Premier League • Matchweek {fixture.matchweek}
                    </p>

                    <span className="rounded-full bg-green-500/15 px-3 py-1 text-sm font-semibold text-green-400">
                        + 5 Points
                    </span>
                </div>
            </div>
        </Link>
    );
}

export default PredictionCard;