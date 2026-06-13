// College Match Engine
// Scores academic fit (GPA/SAT vs school averages) and athletic fit
// (division level vs an athlete's self-rated competitiveness), then
// buckets each school into Reach / Target / Safety.

import type {
  Division,
  MatchCategory,
  School,
  SchoolMatch,
} from "@/lib/types";

export interface MatchInput {
  gpa: number;
  sat?: number; // 400–1600; ACT can be converted before calling
  det?: number; // Duolingo English Test 10–160 (gates, not scored)
  sport?: string;
  position?: string;
  /** 1–10 self/coach rating of athletic level (10 = high-major D1) */
  athleticRating: number;
}

export interface MatchFilters {
  divisions?: Division[];
  states?: string[];
  major?: string;
  maxTuition?: number;
  selectivity?: School["selectivity"][];
}

/** Convert ACT composite to approximate SAT total. */
export function actToSat(act: number): number {
  const table: Record<number, number> = {
    36: 1590, 35: 1540, 34: 1500, 33: 1460, 32: 1430, 31: 1400,
    30: 1370, 29: 1340, 28: 1310, 27: 1280, 26: 1240, 25: 1210,
    24: 1180, 23: 1140, 22: 1110, 21: 1080, 20: 1040, 19: 1010,
    18: 970, 17: 930, 16: 890, 15: 850,
  };
  return table[Math.round(act)] ?? 1000;
}

/** 0–100. 50 = exactly at the school's average admit profile. */
export function academicFit(input: MatchInput, school: School): number {
  const gpaDelta = (input.gpa - school.avgGpa) / 0.4; // 0.4 GPA ≈ one band
  let score = 50 + gpaDelta * 25;

  if (input.sat) {
    const satDelta = (input.sat - school.avgSat) / 120; // 120 pts ≈ one band
    score = 0.55 * score + 0.45 * (50 + satDelta * 25);
  }
  return clamp(Math.round(score), 0, 100);
}

/** Rough competitiveness demanded by each division (1–10 scale). */
const DIVISION_DEMAND: Record<Division, number> = {
  D1: 8.5,
  D2: 6.5,
  D3: 5,
  NAIA: 5.5,
};

/** 0–100. 50 = athlete level matches the division's typical demand. */
export function athleticFit(input: MatchInput, school: School): number {
  const demand = DIVISION_DEMAND[school.division];
  const delta = input.athleticRating - demand; // each point ≈ one tier
  return clamp(Math.round(50 + delta * 16), 0, 100);
}

export function categorize(overall: number): MatchCategory {
  if (overall < 42) return "reach";
  if (overall <= 62) return "target";
  return "safety";
}

export function matchSchool(input: MatchInput, school: School): SchoolMatch {
  const academic = academicFit(input, school);
  const athletic = athleticFit(input, school);
  // Athletic fit gates recruiting more than academics do.
  const overall = Math.round(0.45 * academic + 0.55 * athletic);
  return {
    school,
    academicFit: academic,
    athleticFit: athletic,
    overall,
    category: categorize(overall),
  };
}

export function runMatch(
  input: MatchInput,
  schools: School[],
  filters: MatchFilters = {},
): SchoolMatch[] {
  return schools
    .filter((s) => !filters.divisions?.length || filters.divisions.includes(s.division))
    .filter((s) => !filters.states?.length || filters.states.includes(s.state))
    .filter((s) => !filters.maxTuition || s.tuitionIntl <= filters.maxTuition)
    .filter(
      (s) => !filters.selectivity?.length || filters.selectivity.includes(s.selectivity),
    )
    .filter(
      (s) =>
        !filters.major ||
        s.majors.some((m) => m.toLowerCase().includes(filters.major!.toLowerCase())),
    )
    .map((s) => matchSchool(input, s))
    .sort((a, b) => b.overall - a.overall);
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}
