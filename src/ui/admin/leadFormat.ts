const SQLITE_TIMESTAMP_RE = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/;

export function parseLeadTime(created: string): number {
  const normalized = SQLITE_TIMESTAMP_RE.test(created)
    ? created.replace(" ", "T") + "Z"
    : created;
  return Date.parse(normalized);
}

export function vnDayKey(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString("sv-SE", {
    timeZone: "Asia/Ho_Chi_Minh",
  });
}

export function formatLeadTime(created: string, detailed = false): string {
  const ts = parseLeadTime(created);
  if (Number.isNaN(ts)) return created;
  return new Date(ts).toLocaleString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    ...(detailed
      ? {
          hour: "2-digit",
          minute: "2-digit",
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        }
      : {}),
  });
}

export function formatUpdatedAt(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
  });
}
