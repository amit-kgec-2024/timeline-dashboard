export function generateHourlyTimeline() {
  const hours: string[] = [];
  const now = new Date();
  const start = new Date(now);
  start.setDate(now.getDate() - 15);
  start.setHours(0, 0, 0, 0);

  for (let i = 0; i <= 720; i++) {
    const d = new Date(start.getTime() + i * 60 * 60 * 1000);
    hours.push(d.toISOString().slice(0, 16).replace("T", " "));
  }
  return hours;
}
