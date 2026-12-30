/** Dates are stored as plain Florida dates and times, so format them as UTC. */
export const formatDay = (value: string, options?: Intl.DateTimeFormatOptions) =>
  new Date(`${value}T12:00:00Z`).toLocaleDateString("en-US", {
    ...(options ?? { month: "short", day: "numeric", year: "numeric" }),
    timeZone: "UTC",
  });

export const formatTime = (value: string) =>
  new Date(`2000-01-01T${value}:00Z`).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  });

export const formatRange = (start: string, end: string) =>
  start === end
    ? formatDay(start, { weekday: "short", month: "short", day: "numeric", year: "numeric" })
    : `${formatDay(start, { month: "short", day: "numeric" })} to ${formatDay(end)}`;

export const formatMoney = (value: number) =>
  value > 0
    ? value.toLocaleString("en-US", { style: "currency", currency: "USD" })
    : "Price not set";

/** Today in Florida, as YYYY-MM-DD. */
export const floridaToday = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });

/** "Mon to Fri", or "Wed" for a single day. */
export const formatDays = (start: string, end: string) => {
  const day = (value: string) => formatDay(value, { weekday: "short" });
  return start === end ? day(start) : `${day(start)} to ${day(end)}`;
};
