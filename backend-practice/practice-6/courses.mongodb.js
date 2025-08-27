use("universityCourses");

db.createCollection("courses");
db.createCollection("students");

db.students.insertMany([
  {
    name: "Ali Khan",
    rollNo: "STU001",
    semester: 1,
    enrolledCourses: ["CS101", "MATH101", "PHY101"],
    gpa: 3.2,
  },
  {
    name: "Sara Ahmed",
    rollNo: "STU002",
    semester: 2,
    enrolledCourses: ["BIO101", "ENG201", "HIST201"],
    gpa: 3.8,
  },
  {
    name: "Bilal Hussain",
    rollNo: "STU003",
    semester: 3,
    enrolledCourses: ["PSY201", "SOC201", "POL301"],
    gpa: 2.9,
  },
  {
    name: "Ayesha Noor",
    rollNo: "STU004",
    semester: 4,
    enrolledCourses: ["STAT301", "ACC301", "MKT301"],
    gpa: 3.5,
  },
  {
    name: "Hamza Malik",
    rollNo: "STU005",
    semester: 5,
    enrolledCourses: ["FIN301", "LAW401"],
    gpa: 3.1,
  },
  {
    name: "Nida Shah",
    rollNo: "STU006",
    semester: 6,
    enrolledCourses: ["AI401", "DS401", "SE401"],
    gpa: 3.9,
  },
]);

db.courses.insertMany([
  {
    name: "Computer Science",
    code: "CS101",
    credits: 3,
    semester: 1,
    instructor: "Dr. Ahmed",
    department: "CS",
  },
  {
    name: "Mathematics",
    code: "MATH101",
    credits: 4,
    semester: 1,
    instructor: "Dr. Khan",
    department: "Math",
  },
  {
    name: "Physics",
    code: "PHY101",
    credits: 3,
    semester: 1,
    instructor: "Dr. Fatima",
    department: "Physics",
  },
  {
    name: "Chemistry",
    code: "CHEM101",
    credits: 3,
    semester: 1,
    instructor: "Dr. Aslam",
    department: "Chemistry",
  },
  {
    name: "Biology",
    code: "BIO101",
    credits: 3,
    semester: 2,
    instructor: "Dr. Sara",
    department: "Biology",
  },
  {
    name: "English Literature",
    code: "ENG201",
    credits: 2,
    semester: 2,
    instructor: "Prof. James",
    department: "Humanities",
  },
  {
    name: "History",
    code: "HIST201",
    credits: 2,
    semester: 2,
    instructor: "Dr. Ali",
    department: "History",
  },
  {
    name: "Economics",
    code: "ECON201",
    credits: 3,
    semester: 2,
    instructor: "Dr. Imran",
    department: "Economics",
  },
  {
    name: "Psychology",
    code: "PSY201",
    credits: 3,
    semester: 3,
    instructor: "Dr. Sana",
    department: "Psychology",
  },
  {
    name: "Sociology",
    code: "SOC201",
    credits: 3,
    semester: 3,
    instructor: "Dr. Rehman",
    department: "Sociology",
  },
  {
    name: "Political Science",
    code: "POL301",
    credits: 3,
    semester: 3,
    instructor: "Dr. Hamid",
    department: "Politics",
  },
  {
    name: "Philosophy",
    code: "PHIL301",
    credits: 2,
    semester: 3,
    instructor: "Dr. Noor",
    department: "Philosophy",
  },
  {
    name: "Statistics",
    code: "STAT301",
    credits: 3,
    semester: 4,
    instructor: "Dr. Bilal",
    department: "Math",
  },
  {
    name: "Accounting",
    code: "ACC301",
    credits: 3,
    semester: 4,
    instructor: "Dr. Saeed",
    department: "Business",
  },
  {
    name: "Marketing",
    code: "MKT301",
    credits: 3,
    semester: 4,
    instructor: "Dr. Kamal",
    department: "Business",
  },
  {
    name: "Finance",
    code: "FIN301",
    credits: 3,
    semester: 5,
    instructor: "Dr. Nadia",
    department: "Business",
  },
  {
    name: "Law",
    code: "LAW401",
    credits: 2,
    semester: 5,
    instructor: "Prof. Hassan",
    department: "Law",
  },
  {
    name: "Artificial Intelligence",
    code: "AI401",
    credits: 4,
    semester: 6,
    instructor: "Dr. Zafar",
    department: "CS",
    prerequisites: ["CS101"],
  },
  {
    name: "Data Science",
    code: "DS401",
    credits: 4,
    semester: 6,
    instructor: "Dr. Hira",
    department: "CS",
    prerequisites: ["STAT301"],
  },
  {
    name: "Software Engineering",
    code: "SE401",
    credits: 4,
    semester: 6,
    instructor: "Dr. Umar",
    department: "CS",
    prerequisites: ["CS101"],
  },
]);

// db.courses.find({ credits: 3 });
db.courses.findOne({ credits: 4 });

// console.log(a.count());

// db.courses.updateMany({ credits: 4 }, { $set: { credits: 100 } });

db.dropDatabase("courses")
