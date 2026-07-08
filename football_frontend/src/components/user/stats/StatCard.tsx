interface StatCardProps {
    label: string;
    value: string | number;
    accent?: boolean;
}

function StatCard({ label, value, accent = false }: StatCardProps) {
    return (
        <div className="flex flex-col justify-between rounded-lg border border-white/10 
        bg-white/5 p-4 transition-all duration-200 ease-out hover:-translate-y-1 
        hover:bg-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-black/30">
            <span className="text-xs uppercase tracking-wide text-neutral-400">
                {label}
            </span>
            <span
                className={`mt-2 text-2xl font-semibold ${
                    accent ? "text-yellow-400" : "text-white"
                }`}
            >
                {value}
            </span>
        </div>
    );
}

export default StatCard;