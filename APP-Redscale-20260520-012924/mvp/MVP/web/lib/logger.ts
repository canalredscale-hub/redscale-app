type LogLevel = "info" | "warn" | "error";

export function logEvent(event: string, payload: Record<string, unknown> = {}, level: LogLevel = "info") {
  const envelope = {
    level,
    event,
    timestamp: new Date().toISOString(),
    payload,
  };

  const line = JSON.stringify(envelope);

  if (level === "error") {
    console.error(line);
    return;
  }

  if (level === "warn") {
    console.warn(line);
    return;
  }

  console.log(line);
}
