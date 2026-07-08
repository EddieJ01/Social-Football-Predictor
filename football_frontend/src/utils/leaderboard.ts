
export function sortByPoints<T extends { points: number | null }>(members: T[]): T[] {
    return [...members].sort((a, b) => (b.points ?? 0) - (a.points ?? 0));
}