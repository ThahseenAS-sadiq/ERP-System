
export const periods = [
  "8:30 – 9:20",
  "9:20 – 10:10",
  "10:20 – 11:10",
  "11:10 – 12:00",
  "12:45 – 1:30",
  "1:30 – 2:15",
  "2:15 – 3:00",
];

export const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export const timetableData = [
  // Monday
  [
    { subject: "Data Structures", code: "CS101", batch: "4th Year CSE" },
    { subject: "Free", code: "", batch: "" },
    { subject: "Database Management Systems", code: "CS103", batch: "2nd Year ECE" },
    { subject: "Free", code: "", batch: "" },
    { subject: "Algorithms", code: "CS102", batch: "1st Year Robotics" },
    { subject: "Free", code: "", batch: "" },
    { subject: "Data Structures", code: "CS101", batch: "4th Year CSE" },
  ],
  // Tuesday
  [
    { subject: "Free", code: "", batch: "" },
    { subject: "Algorithms", code: "CS102", batch: "1st Year Robotics" },
    { subject: "Free", code: "", batch: "" },
    { subject: "Data Structures", code: "CS101", batch: "4th Year CSE" },
    { subject: "Database Management Systems", code: "CS103", batch: "2nd Year ECE" },
    { subject: "Free", code: "", batch: "" },
    { subject: "Algorithms", code: "CS102", batch: "1st Year Robotics" },
  ],
  // Wednesday
  [
    { subject: "Database Management Systems", code: "CS103", batch: "2nd Year ECE" },
    { subject: "Data Structures", code: "CS101", batch: "4th Year CSE" },
    { subject: "Free", code: "", batch: "" },
    { subject: "Algorithms", code: "CS102", batch: "1st Year Robotics" },
    { subject: "Free", code: "", batch: "" },
    { subject: "Data Structures", code: "CS101", batch: "4th Year CSE" },
    { subject: "Free", code: "", batch: "" },
  ],
  // Thursday
  [
    { subject: "Algorithms", code: "CS102", batch: "1st Year Robotics" },
    { subject: "Free", code: "", batch: "" },
    { subject: "Data Structures", code: "CS101", batch: "4th Year CSE" },
    { subject: "Free", code: "", batch: "" },
    { subject: "Database Management Systems", code: "CS103", batch: "2nd Year ECE" },
    { subject: "Algorithms", code: "CS102", batch: "1st Year Robotics" },
    { subject: "Free", code: "", batch: "" },
  ],
  // Friday
  [
    { subject: "Free", code: "", batch: "" },
    { subject: "Database Management Systems", code: "CS103", batch: "2nd Year ECE" },
    { subject: "Algorithms", code: "CS102", batch: "1st Year Robotics" },
    { subject: "Data Structures", code: "CS101", batch: "4th Year CSE" },
    { subject: "Free", code: "", batch: "" },
    { subject: "Free", code: "", batch: "" },
    { subject: "Database Management Systems", code: "CS103", batch: "2nd Year ECE" },
  ],
  // Saturday
  [
    { subject: "Leave", code: "", batch: "" },
    { subject: "Leave", code: "", batch: "" },
    { subject: "Leave", code: "", batch: "" },
    { subject: "Leave", code: "", batch: "" },
    { subject: "Leave", code: "", batch: "" },
    { subject: "Leave", code: "", batch: "" },
    { subject: "Leave", code: "", batch: "" },
  ],
];

export const periodTimes = [
  { start: { hour: 8, minute: 30 }, end: { hour: 9, minute: 20 } },
  { start: { hour: 9, minute: 20 }, end: { hour: 10, minute: 10 } },
  { start: { hour: 10, minute: 20 }, end: { hour: 11, minute: 10 } },
  { start: { hour: 11, minute: 10 }, end: { hour: 12, minute: 0 } },
  { start: { hour: 12, minute: 45 }, end: { hour: 13, minute: 30 } },
  { start: { hour: 13, minute: 30 }, end: { hour: 14, minute: 15 } },
  { start: { hour: 14, minute: 15 }, end: { hour: 15, minute: 0 } },
];
