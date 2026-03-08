
export const years = [1, 2, 3, 4];
export const semesters = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

export const classes = [
  "CSE (AI&ML)",
  "CSE (Cyber Sec)",
  "Mechanical",
  "EEE",
  "Robotics",
];

export type Student = {
  rollNo: string;
  name: string;
  status: 'present' | 'absent' | 'od';
};

const generateAllStudentData = () => {
    const allStudents: { [key: string]: Student[] } = {};
    const classPrefixes: { [key: string]: string } = {
        "CSE (AI&ML)": "AML",
        "CSE (Cyber Sec)": "CSL",
        "Mechanical": "MEC",
        "EEE": "EEE",
        "Robotics": "ROB",
    };

    years.forEach(year => {
        semesters.forEach(semester => {
            classes.forEach(className => {
                const key = `${year}_${semester}_${className}`;
                const prefix = classPrefixes[className] || "GEN";
                const studentCount = 40 + (key.length % 11); // 40 to 50 students, deterministic
    
                allStudents[key] = Array.from({ length: studentCount }, (_, i) => ({
                    rollNo: `${prefix}2${String(year).slice(-1)}0${String(i + 1).padStart(2, '0')}`,
                    name: `Student ${className} ${i + 1}`,
                    status: 'present' as const,
                }));
            });
        });
    });
    return allStudents;
};


export const studentData: { [key: string]: Student[] } = generateAllStudentData();


const baseTimetable = [
    { period: 1, time: "8:30 – 9:20", subject: "Subject A", code: "SUB101" },
    { period: 2, time: "9:20 – 10:10", subject: "Subject B", code: "SUB102" },
    { period: 3, time: "10:20 – 11:10", subject: "Free", code: "" },
    { period: 4, time: "11:10 – 12:00", subject: "Subject C", code: "SUB103" },
    { period: 5, time: "12:45 – 1:30", subject: "Lab A", code: "SUBL101" },
    { period: 6, time: "1:30 – 2:15", subject: "Lab A", code: "SUBL101" },
    { period: 7, time: "2:15 – 3:00", subject: "Free", code: "" },
];

const generateAllTimetables = () => {
    const allTimetables: { [key: string]: any[] } = {};
    years.forEach(year => {
        semesters.forEach(semester => {
            classes.forEach(className => {
                const key = `${year}_${semester}_${className}`;
                
                // Specific timetables
                if (className === "CSE (AI&ML)" && semester === "V") {
                     allTimetables[key] = [
                        { period: 1, time: "8:30 – 9:20", subject: "Artificial Intelligence", code: "AI501" },
                        { period: 2, time: "9:20 – 10:10", subject: "Cloud Computing", code: "AML503" },
                        { period: 3, time: "10:20 – 11:10", subject: "Free", code: "" },
                        { period: 4, time: "11:10 – 12:00", subject: "Data Science", code: "DS503" },
                        { period: 5, time: "12:45 – 1:30", subject: "AI Lab", code: "AI501L" },
                        { period: 6, time: "1:30 – 2:15", subject: "AI Lab", code: "AI501L" },
                        { period: 7, time: "2:15 – 3:00", subject: "Free", code: "" },
                    ];
                } else if (className === "CSE (Cyber Sec)" && semester === "V") {
                    allTimetables[key] = [
                        { period: 1, time: "8:30 – 9:20", subject: "Network Security", code: "CS501" },
                        { period: 2, time: "9:20 – 10:10", subject: "Cryptography", code: "CS502" },
                        { period: 3, time: "10:20 – 11:10", subject: "Ethical Hacking", code: "CS503" },
                        { period: 4, time: "11:10 – 12:00", subject: "Free", code: "" },
                        { period: 5, time: "12:45 – 1:30", subject: "Security Lab", code: "CS501L" },
                        { period: 6, time: "1:30 – 2:15", subject: "Security Lab", code: "CS501L" },
                        { period: 7, time: "2:15 – 3:00", subject: "Cyber Forensics", code: "CS504" },
                    ];
                }
                else {
                     // Fallback to a generic timetable
                    allTimetables[key] = baseTimetable;
                }
            });
        });
    });
    return allTimetables;
};


export const dailyTimetable: { [key: string]: any[] } = generateAllTimetables();
