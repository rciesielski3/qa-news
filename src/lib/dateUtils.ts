import type { Article } from '@/lib/types';

export function getUTCToday(): Date {
  const now = new Date();
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
}

export function getYesterdayUTC(): Date {
  const today = getUTCToday();
  return new Date(today.getTime() - 24 * 60 * 60 * 1000);
}

const WARSAW_TZ = 'Europe/Warsaw';

function warsawParts(date: Date): { time: string; zone: string } {
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: WARSAW_TZ,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
  const zone = new Intl.DateTimeFormat('en-GB', {
    timeZone: WARSAW_TZ,
    timeZoneName: 'shortOffset',
  })
    .formatToParts(date)
    .find((p) => p.type === 'timeZoneName')?.value;
  return { time, zone: zone ?? 'GMT+1' };
}

/** Zone label for Warsaw at the given instant, e.g. 'GMT+1' (winter) or 'GMT+2' (summer). */
export function getWarsawZoneLabel(isoString?: string): string {
  return warsawParts(isoString ? new Date(isoString) : new Date()).zone;
}

export function getArticlesForDate(articles: Article[], targetDate: Date): Article[] {
  const targetStart = targetDate.getTime();
  const targetEnd = targetStart + 24 * 60 * 60 * 1000;

  return articles.filter((article) => {
    if (!article.publishedAt) return false;
    const pubTime = new Date(article.publishedAt).getTime();
    return pubTime >= targetStart && pubTime < targetEnd;
  });
}

export function formatTimeInBothZones(isoString: string): string {
  return warsawParts(new Date(isoString)).time;
}
