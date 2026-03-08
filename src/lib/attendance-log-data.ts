
export type AttendanceEntry = {
  id: number;
  date: string;
  status: 'Present' | 'Absent' | 'Leave' | 'OD';
  checkIn?: string;
  checkOut?: string;
  updatedByAdmin?: boolean;
  remarks?: string;
};

const generateAttendanceData = (days: number): AttendanceEntry[] => {
  const data: AttendanceEntry[] = [];
  // Use a fixed date to prevent hydration errors between server and client rendering.
  const today = new Date('2025-09-01T12:00:00Z');
  const statuses: AttendanceEntry['status'][] = [
    'Present',
    'Absent',
    'Leave',
    'OD',
  ];
  let entryId = 1;
  let workDayIndex = 0;

  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    let entry: AttendanceEntry;

    if (date.getDay() === 0) {
      // Sunday
      entry = {
        id: entryId++,
        date: date.toISOString().split('T')[0],
        status: 'Leave',
        remarks: 'College Leave (Sunday)',
      };
    } else {
      // Other days
      const status = statuses[workDayIndex % statuses.length];
      workDayIndex++;

      entry = {
        id: entryId++,
        date: date.toISOString().split('T')[0],
        status: status,
      };

      if (status === 'Present' || status === 'OD') {
        entry.checkIn = '08:30 am';
        entry.checkOut = '03:00 pm';
      }

      if (workDayIndex % 5 === 0 && status !== 'Leave') {
        entry.updatedByAdmin = true;
        entry.remarks = `Status updated by admin.`;
      } else if (status === 'Leave') {
        entry.remarks = 'Approved leave.';
      } else if (status === 'Absent') {
        entry.remarks = 'Unplanned absence.';
      } else if (status === 'OD') {
        entry.remarks = 'On official duty for event.';
      }
    }

    data.push(entry);
  }

  return data;
};

export const attendanceLogData: AttendanceEntry[] = generateAttendanceData(60);
