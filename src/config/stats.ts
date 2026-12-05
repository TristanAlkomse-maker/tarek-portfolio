/**
 * About-section statistics.
 *
 * Every value is `null` by default, and the whole stats row stays hidden until at least
 * one value is a real, verifiable number. To show a stat, replace `null` with a number,
 * e.g. `projectsDelivered: 12`. A `suffix` such as '+' is optional.
 *
 * Deliberately NOT included: "Years of experience". Do not add numbers you cannot back up.
 */
export const stats: { key: 'projectsDelivered' | 'solutionsDeveloped' | 'technologiesUsed'; value: number | null; suffix?: string }[] = [
  { key: 'projectsDelivered', value: null },
  { key: 'solutionsDeveloped', value: null },
  { key: 'technologiesUsed', value: null },
];

export const visibleStats = stats.filter((s): s is { key: (typeof stats)[number]['key']; value: number; suffix?: string } => typeof s.value === 'number');
