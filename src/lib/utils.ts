export function formatRuntime(minutes: number): string {
  return `${minutes} min`;
}

export function formatFilmMeta(
  year: number,
  genre: string,
  runtimeMinutes?: number
): string {
  const parts = [String(year), genre];
  if (runtimeMinutes !== undefined) {
    parts.push(formatRuntime(runtimeMinutes));
  }
  return parts.join(" · ");
}

export function formatReviewCountLabel(count: number): string {
  if (count <= 0) {
    return "No scored reviews yet";
  }
  if (count === 1) {
    return "Based on 1 scored review";
  }
  return `Based on ${count} scored reviews`;
}
