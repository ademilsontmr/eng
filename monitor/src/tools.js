// Dates, hours and small helpers of the Control Center
const TZ = "America/Sao_Paulo";
export const HOUR = 36e5, DAY = 24 * HOUR;
export const e = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const link = (u, text) => (/^https:\/\//.test(u ?? "") ? `<a href="${e(u)}" target="_blank" rel="noopener noreferrer">${e(text)}</a>` : e(text));
const format = (options) => {
  const f = new Intl.DateTimeFormat("pt-BR", { timeZone: TZ, ...options });
  return (t) => f.format(new Date(t));
};
export const clock = format({ hour: "2-digit", minute: "2-digit" });
export const date = format({ day: "2-digit", month: "2-digit" });
export const weekday = format({ weekday: "short" });
export const longDay = format({ weekday: "long", day: "numeric", month: "long" });
export const when = (t) => (t ? `${date(t)}, ${clock(t)}` : "Nunca");
export const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/** "há 3 h", "em 40 min". */
export function relative(t, now) {
  const minutes = Math.round(Math.abs(now - t) / 6e4);
  const text = minutes < 60 ? `${minutes} min` : minutes < 48 * 60 ? `${Math.round(minutes / 60)} h` : `${Math.round(minutes / 1440)} dias`;
  return t > now ? `em ${text}` : `há ${text}`;
}

/** The writer starts at these hours in New York, also in daylight saving time. */
export const SLOTS = [7, 9, 11, 13, 15, 17, 19];
const newYork = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", hourCycle: "h23" });
const start = (t, step) => {
  while (!SLOTS.includes(Number(newYork.format(t)))) t += step;
  return t;
};
const hourOf = (now) => Math.floor(now / HOUR) * HOUR;
export const nextRun = (now) => start(hourOf(now) + HOUR, HOUR);
export const lastRun = (now) => start(hourOf(now), -HOUR);
const newYorkDay = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", dateStyle: "short" });
export const newYorkClock = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/New_York", hour: "2-digit", minute: "2-digit" });
/** Every start of the present day in New York. */
export const startsToday = (now) =>
  Array.from({ length: 49 }, (_, i) => hourOf(now) + (i - 24) * HOUR).filter((t) => newYorkDay.format(t) === newYorkDay.format(now) && SLOTS.includes(Number(newYork.format(t))));
