import { Link } from "react-router";
import type { Group } from "../../pages/group/MyGroups";

interface GroupSummaryProps {
    group: Group
}
function GroupSummary({ group }: GroupSummaryProps) {
    return (
        <div className="mx-auto w-full max-w-2xl p-4">
            <div className="rounded-2xl border border-border bg-surface shadow-custom transition-all duration-200 hover:-translate-y-1 hover:bg-surface/30">

                <Link
                    to={`/groups/${group.id}`}
                    className="block p-5 md:p-6"
                >
                    <div className="flex flex-col gap-6 md:flex-row md:justify-between">

                        <div className="flex-1">
                            <h2 className="text-xl font-bold text-gray-200">
                                {group.name}
                            </h2>

                            <p className="mt-1 text-sm text-gray-400">
                                Owner: {group.owner.name}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm md:text-right">
                            <div>
                                <p className="text-gray-400">Your Position</p>
                                <p className="font-semibold">-</p>
                            </div>

                            <div>
                                <p className="text-gray-400">Leader</p>
                                <p className="font-semibold">—</p>
                            </div>

                            <div>
                                <p className="text-gray-400">National Rank</p>
                                <p className="font-semibold">—</p>
                            </div>

                            <div>
                                <p className="text-gray-400">Global Rank</p>
                                <p className="font-semibold">—</p>
                            </div>
                        </div>
                    </div>
                </Link>

                <div className="border-t border-border px-5 py-4 md:px-6">
                    <Link
                        to={`/group/${group.id}/edit`}
                        className="inline-flex rounded-xl bg-secondary px-4 py-2 font-semibold text-black transition hover:scale-105 hover:bg-background_hov"
                    >
                        Edit Group
                    </Link>
                </div>

            </div>
        </div>
    );
}

export default GroupSummary;