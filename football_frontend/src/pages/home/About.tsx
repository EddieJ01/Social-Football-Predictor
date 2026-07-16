import { Trophy, Users, Target, CheckCircle2 } from "lucide-react";

function About() {
    return (
        <div className="w-full rounded-2xl border border-border bg-background p-6 shadow-main_card">
            <h2 className="text-2xl font-bold">⚽ How It Works</h2>

            <p className="mt-2 text-sm text-gray-400">
                Predict Premier League matches, compete against your friends,
                and climb the leaderboard every gameweek.
            </p>

            <div className="mt-6 space-y-5">

                <div className="flex gap-4">
                    <Target className="mt-1 h-6 w-6 text-secondary" />
                    <div>
                        <h3 className="font-semibold">1. Make Predictions</h3>
                        <p className="text-sm text-gray-400">
                            Predict the outcome of every Premier League fixture
                            before kick-off. Once a match starts, predictions are locked.
                        </p>
                    </div>
                </div>

                <div className="flex gap-4">
                    <Users className="mt-1 h-6 w-6 text-secondary" />
                    <div>
                        <h3 className="font-semibold">2. Join Groups</h3>
                        <p className="text-sm text-gray-400">
                            Create private groups with friends, family or work
                            colleagues and compete throughout the season.
                        </p>
                    </div>
                </div>

                <div className="flex gap-4">
                    <Trophy className="mt-1 h-6 w-6 text-secondary" />
                    <div>
                        <h3 className="font-semibold">3. Earn Points</h3>
                        <p className="text-sm text-gray-400">
                            Correct predictions earn points. The more accurate
                            your predictions, the higher you'll climb the league table.
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center mt-8 rounded-xl bg-background_hov text-black p-4">
                <h3 className="mb-3 font-semibold">Scoring</h3>

                <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span>Correct result (Win / Draw / Loss) — <strong>3 points</strong></span>
                    </div>

                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        <span>Exact scoreline — <strong>5 points</strong></span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;