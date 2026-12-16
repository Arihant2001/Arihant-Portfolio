import { ExperienceGroup } from "@/types/portfolio";

const MONTH_INDEX: Record<string, number> = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
};

interface YearMonth {
  year: number;
  month: number; // 0-11
}

function parseMonthToken(token: string, now: Date): YearMonth | null {
  const cleaned = token.trim().toLowerCase();
  if (cleaned === "present" || cleaned === "current" || cleaned === "now") {
    return { year: now.getFullYear(), month: now.getMonth() };
  }

  const match = cleaned.match(/^([a-z]+)\s+(\d{4})$/);
  if (!match) return null;

  const month = MONTH_INDEX[match[1]];
  const year = Number(match[2]);
  if (month === undefined || Number.isNaN(year)) return null;

  return { year, month };
}

function parseDateRange(
  period: string,
  now: Date
): { start: YearMonth; end: YearMonth; basePeriod: string } | null {
  // Strip any existing "· X yrs Y mos" suffix so Present roles recalculate dynamically
  const basePeriod = period.split("·")[0].trim();
  const parts = basePeriod.split(/\s*[–—-]\s*/);
  if (parts.length !== 2) return null;

  const start = parseMonthToken(parts[0], now);
  const end = parseMonthToken(parts[1], now);
  if (!start || !end) return null;

  return { start, end, basePeriod };
}

function diffMonthsInclusive(start: YearMonth, end: YearMonth): number {
  const raw = (end.year - start.year) * 12 + (end.month - start.month) + 1;
  return Math.max(1, raw);
}

export function formatDurationFromMonths(totalMonths: number): string {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];

  if (years > 0) {
    parts.push(`${years} ${years === 1 ? "yr" : "yrs"}`);
  }
  if (months > 0) {
    parts.push(`${months} ${months === 1 ? "mo" : "mos"}`);
  }

  return parts.join(" ");
}

export function enrichExperienceDurations(
  experiences: ExperienceGroup[],
  now: Date = new Date()
): ExperienceGroup[] {
  return experiences.map((group) => {
    let earliest: YearMonth | null = null;
    let latest: YearMonth | null = null;

    const enrichedRoles = group.roles.map((role) => {
      const parsed = parseDateRange(role.period, now);
      if (!parsed) return role;

      const startVal = parsed.start.year * 12 + parsed.start.month;
      const endVal = parsed.end.year * 12 + parsed.end.month;

      if (!earliest || startVal < earliest.year * 12 + earliest.month) {
        earliest = parsed.start;
      }
      if (!latest || endVal > latest.year * 12 + latest.month) {
        latest = parsed.end;
      }

      const months = diffMonthsInclusive(parsed.start, parsed.end);
      const durationText = formatDurationFromMonths(months);

      return {
        ...role,
        period: `${parsed.basePeriod} · ${durationText}`,
      };
    });

    let totalDuration = group.totalDuration;
    if (group.roles.length > 1 && earliest && latest) {
      const totalMonths = diffMonthsInclusive(earliest, latest);
      totalDuration = formatDurationFromMonths(totalMonths);
    }

    return {
      ...group,
      totalDuration,
      roles: enrichedRoles,
    };
  });
}
