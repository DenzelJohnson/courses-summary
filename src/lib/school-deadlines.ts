import { twoDA4Tasks } from "./2da4-tasks";
import { threeBB4Tasks } from "./3bb4-tasks";
import { courseTasks } from "./course-tasks";

const toronto = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/Toronto",
  timeZoneName: "longOffset",
});

function torontoOffset(instant: Date) {
  return toronto.formatToParts(instant).find(part => part.type === "timeZoneName")!.value.slice(3);
}

function deadlineAt(calendarDate: number, label: string) {
  const day = String(calendarDate).replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3");
  const clock = label.match(/\b([01]?\d|2[0-3]):[0-5]\d\b/)?.[0].padStart(5, "0") ?? "23:59";
  const wallTime = day + "T" + clock + ":00";
  const approximate = new Date(wallTime + "Z");
  const candidate = new Date(wallTime + torontoOffset(approximate));
  return new Date(wallTime + torontoOffset(candidate)).toISOString();
}

export const schoolDeadlines = [...courseTasks, ...twoDA4Tasks, ...threeBB4Tasks].flatMap(task => {
  const type = /^tutorial-\d+$/.test(task.id) ? "Tutorial" : task.type;
  if (!task.calendarDate || !["Assignment", "Lab", "Tutorial"].includes(type)) return [];
  return [{ type, dueAt: deadlineAt(task.calendarDate, task.date) }];
});
