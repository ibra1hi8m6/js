//1
const jsTips = [
    "Use 'const' and 'let' instead of 'var' to avoid scoping issues.",
    "Use template literals (backticks) for easier string concatenation.",
    "The '===' operator checks for both value and type equality.",
    "Destructuring makes extracting data from objects and arrays much cleaner.",
    "Arrow functions provide a shorter syntax and lexical 'this' binding.",
    "Use 'Array.map()' or 'Array.filter()' to handle data without mutating the original array.",
    "Spread syntax (...) is great for copying arrays or merging objects.",
    "Handle asynchronous code cleanly with async/await instead of nested callbacks.",
    "Use optional chaining (?.) to safely access nested object properties.",
    "Keep your code DRY (Don't Repeat Yourself) by creating reusable functions."
];
let randomInt = Math.floor(Math.random() * 10) + 1;
if (randomInt < 10 && randomInt >= 0) {
    const randomTip = jsTips[randomInt];
    console.log(randomTip);
} else {
    let randomInt = Math.floor(Math.random() * 10) + 1;
    const randomTip = jsTips[randomInt];
    console.log(randomTip);
}

//2
let arr1 = [60, 100, 10, 15, 85]

const passingStudents = arr1.filter(grade => grade >= 50);

const averageGrade = arr1.reduce((sum, grade) => sum + grade, 0) / arr1.length;

const sortedGrades = arr1.sort((a, b) => b - a)

const highestValidGrade = sortedGrades.find(grade => grade <= 100)

console.log("Grades below 60: ")
arr1.forEach(grade => {
    if (grade < 60) {
        console.log(grade)
    }
})
console.log("Passing Students:", passingStudents);
console.log("Average Grade:", averageGrade);
console.log("Sorted Grades:", sortedGrades);
console.log("Highest Grade (<= 100):", highestValidGrade);

//3
let Students = [
    {
        name: "Ibrahim",
        age: 23,
        Grades: 95,
        printInfo() {
            console.log(this.name, this.age, this.Grades)
        }

    },
    {
        name: "awad",
        age: 254,
        Grades: 55,
        printInfo() {
            console.log(this.name, this.age, this.Grades)
        }

    },
    {
        name: "Sara",
        age: 21,
        Grades: 72,
        printInfo() {
            console.log(this.name, this.age, this.Grades)
        }
    }
]
const Firststudent = Students.find(s => s.Grades >= 90 && s.Grades <= 100)
console.log(firstStudent.name);

const namesOfStudents = Students.filter(s => s.Grades < 60)

namesOfStudents.forEach(s => console.log(s.name))

Students.push({
    name: "Ali",
    age: 22,
    Grades: 88,
    printInfo() {
        console.log(this.name, this.age, this.Grades);
    }
});

Students.forEach(s => s.printInfo());

Students.pop();

Students.forEach(s => s.printInfo());

Students.sort((a, b) => a.name.localeCompare(b.name))



Students.splice(2, 0,
    { name: "Mona", age: 20, Grades: 98, printInfo() { console.log(this.name); } },
    { name: "Omar", age: 25, Grades: 45, printInfo() { console.log(this.name); } }
)

Students.splice(3, 1);

const studentsWithAvg = Students.map(s => ({
    name: s.name,
    averageGrade: s.Grades
}));

console.log(studentsWithAvg);


//4

const students = [
    {
        name: "Ahmed",
        grades: [85, 90, 78],
        attendance: [true, true, true, false, true]
    },
    {
        name: "Sara",
        grades: [60, 55, 70],
        attendance: [true, false, false, true, false]
    },
    {
        name: "Omar",
        grades: [95, 92, 88],
        attendance: [true, true, true, true, true]
    },
    {
        name: "Lina",
        grades: [45, 50, 58],
        attendance: [true, false, true, false, true]
    }
];
//1 & 2
students.forEach(student => {
    const presentCount = student.attendance.filter(day => dat === true).length
    student.attendanceRate = (presentCount / student.attendance.length) * 100
})
//3
const lowAttendanceStudents = students.filter(s => s.attendanceRate < 75)
console.log("Low Attendance:", lowAttendanceStudents.map(s => s.name))
//4

const highAttendanceStudents = students.filter(s => s.attendanceRate >= 75)

const topStudent = highAttendanceStudents.reduce((Prev, current) => {
    const getAvg = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length
    return getAvg(current.grades) > getAvg(prev.grades) ? current : prev;
})
console.log("Top student with good attendance:", topStudent.name);


//5

const honorBadgeWinners = students
    .filter(s => {
        const avgGrade = s.grades.reduce((a, b) => a + b, 0) / s.grades.length;
        return s.attendanceRate >= 90 && avgGrade >= 85;
    })
    .map(s => s.name);

console.log("Honor Badge Winners:", honorBadgeWinners);



const courses = [
    {
        courseName: "JavaScript",
        instructor: "Mr. Smith",
        students: [
            { name: "Ahmed", grades: [80, 90, 85] },
            { name: "Sara", grades: [60, 65, 70] },
            { name: "Omar", grades: [95, 92, 88] }
        ]
    },
    {
        courseName: "Databases",
        instructor: "Ms. Johnson",
        students: [
            { name: "Lina", grades: [55, 58, 60] },
            { name: "Yousef", grades: [72, 75, 78] },
            { name: "Mona", grades: [88, 90, 92] }
        ]
    }
]; 

//1and2
courses.forEach(course => {
    course.students.forEach(student => {
        const sum = student.grades.reduce((acc , val) => acc + val ,0)
        student.averageGrade = sum / student.grades.length;
    })
})
//3
courses.forEach(course => {
    const studentAvgSum = course.students.reduce((acc, student) => acc + student.averageGrade , 0)
    courses.courseAverage = studentAvgSum / course.students.length;
})
//4
const topCourses = courses.filter(course => course.courseAverage > 70);

//5
const strugglingStudents = topCourses.flatMap(course => 
  course.students
    .filter(student => student.averageGrade < course.courseAverage)
    .map(student => student.name)
)
//6
const sortedNames = strugglingStudents.sort()

console.log("Sorted Struggling Students:", sortedNames)