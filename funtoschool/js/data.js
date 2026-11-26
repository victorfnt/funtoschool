const STORAGE_KEY = "edupulse_school_demo_v1";

const DEFAULT_SCHOOL_DATA = {
  schoolName: "Funto Academy",
  term: "First Term",
  session: "2026/2027",
  subjects: ["Mathematics", "English Language", "Basic Science", "Civic Education"],
  classes: ["Primary 5", "JSS 2"],
  announcements: [
    {
      id: 1,
      title: "First Term Examination & Result Upload",
      date: "Nov 26, 2026",
      message: "Teachers must finalize all CA and Exam entries before Friday 4:00 PM."
    },
    {
      id: 2,
      title: "School Fees Clearance Notice",
      date: "Nov 20, 2026",
      message: "Parents are kindly reminded to complete termly fee payments to unlock online report cards."
    }
  ],
  teachers: [
    {
      id: "TCH/001",
      name: "Mr. Emeka Okafor",
      subject: "Mathematics",
      assignedClass: "JSS 2",
      status: "Active"
    },
    {
      id: "TCH/002",
      name: "Mrs. Fatima Bello",
      subject: "English Language",
      assignedClass: "Primary 5",
      status: "Active"
    },
    {
      id: "TCH/003",
      name: "Mr. Samuel Danjuma",
      subject: "Basic Science",
      assignedClass: "JSS 2",
      status: "Suspended"
    }
  ],
  students: [
    {
      id: "SCH/2026/001",
      name: "Chinedu Eze",
      className: "JSS 2",
      feeStatus: "Paid",
      scores: {
        "Mathematics": { ca1: 16, ca2: 18, exam: 52 },
        "English Language": { ca1: 15, ca2: 16, exam: 48 },
        "Basic Science": { ca1: 18, ca2: 17, exam: 54 },
        "Civic Education": { ca1: 14, ca2: 15, exam: 45 }
      }
    },
    {
      id: "SCH/2026/002",
      name: "Amina Ibrahim",
      className: "JSS 2",
      feeStatus: "Owing",
      scores: {
        "Mathematics": { ca1: 14, ca2: 15, exam: 44 },
        "English Language": { ca1: 17, ca2: 18, exam: 50 },
        "Basic Science": { ca1: 15, ca2: 14, exam: 42 },
        "Civic Education": { ca1: 16, ca2: 16, exam: 49 }
      }
    },
    {
      id: "SCH/2026/003",
      name: "David Adeyemi",
      className: "JSS 2",
      feeStatus: "Paid",
      scores: {
        "Mathematics": { ca1: 12, ca2: 13, exam: 36 },
        "English Language": { ca1: 14, ca2: 12, exam: 40 },
        "Basic Science": { ca1: 13, ca2: 14, exam: 38 },
        "Civic Education": { ca1: 15, ca2: 15, exam: 43 }
      }
    },
    {
      id: "SCH/2026/004",
      name: "Zainab Musa",
      className: "Primary 5",
      feeStatus: "Paid",
      scores: {
        "Mathematics": { ca1: 18, ca2: 19, exam: 55 },
        "English Language": { ca1: 17, ca2: 18, exam: 51 },
        "Basic Science": { ca1: 16, ca2: 17, exam: 49 },
        "Civic Education": { ca1: 19, ca2: 18, exam: 56 }
      }
    },
    {
      id: "SCH/2026/005",
      name: "Samuel Okafor",
      className: "Primary 5",
      feeStatus: "Owing",
      scores: {
        "Mathematics": { ca1: 11, ca2: 12, exam: 30 },
        "English Language": { ca1: 13, ca2: 11, exam: 35 },
        "Basic Science": { ca1: 12, ca2: 13, exam: 33 },
        "Civic Education": { ca1: 14, ca2: 13, exam: 39 }
      }
    }
  ]
};