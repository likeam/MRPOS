// src/helpers/timeWindow.js
/**
 * getDailyTimeWindow(dateString)
 * Returns start and end Date objects for the special daily window:
 * start = date at 10:00 local
 * end = next day at 02:00 local
 *
 * Example: dateString = '2025-08-31' => start 2025-08-31T10:00, end 2025-09-01T02:00
 */
export const getDailyTimeWindow = (dateString) => {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) throw new Error("Invalid date string");
  const start = new Date(date);
  start.setHours(10, 0, 0, 0);
  const end = new Date(date);
  end.setDate(end.getDate() + 1);
  end.setHours(2, 0, 0, 0);
  return { start, end };
};

/**
 * getWeekWindow(startDateString): returns start and end for 7-day window
 */
export const getWeekWindow = (startDateString) => {
  const start = new Date(startDateString);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  return { start, end };
};

/**
 * getMonthWindow(year, month) — month is 1-12
 */
export const getMonthWindow = (year, month) => {
  const start = new Date(year, month - 1, 1, 0, 0, 0, 0);
  const end = new Date(year, month, 1, 0, 0, 0, 0); // next month
  return { start, end };
};
