interface Subject {
    SubjectName: string;
    score: number | string;
}

interface Student {
    name: string;
    age: number;
    subjects: Subject[];
}

let students: Student[] = []

function addStudent(student: Student): void {
    students.push(student);
    console.log("Thêm sinh viên thành công");
}

function updateStudent(name: string, newName: string, newAge: number): void {
    let findStudent = students.find(student => student.name === name);
    if(findStudent) {
        findStudent.name = newName;
        findStudent.age= newAge;
    } else {
        console.log("Không tìm thấy sinh viên");
    }
}

function deleteStudent(name: string): void {
    let deleteIndex = students.findIndex((student) => student.name);
    if(deleteIndex != -1) {
        students.splice(deleteIndex, 1);
    } else {
        console.log("Không tìm thấy sinh viên");
    }
}

function convert(score: string): number {
    switch(score) {
        case "A":
            return 10;
        case "B":
            return 8;
        case "C":
            return 6;
        case "D":
            return 4;
        default:
            return 0;
    }
}

function avg(student: Student): number {
    let total = student.subjects.reduce((acc, element) => {
        if(typeof element.score === "number") {
            return acc + element.score;
        } else {
            return acc + convert(element.score)
        }
    }, 0)
    return total/student.subjects.length;
}

function rank(student: Student): string {
    let avgScore = avg(student);
    if(avgScore >= 8.5) {
        return "Giỏi"
    } else if(avgScore >= 6.5) {
        return "Khá"
    } else if(avgScore > 5) {
        return "Trung bình"
    } else {
        return "Yếu"
    }
}

function showStudent(): void {
    console.log("Danh sách sinh viên");
    students.forEach(student => {
        let avgScore = avg(student);
        let studentRank = rank(student);
        console.log(`Tên: ${student.name}, tuổi: ${student.age}, ĐTB: ${avgScore}, Xếp loại: ${studentRank} `);
    })
}

addStudent({
    name: "A",
    age: 20,
    subjects:[
        {SubjectName: "Math", score: 9},
        {SubjectName: "English", score: "B"},
    ]
})

addStudent({
    name: "B",
    age: 21,
    subjects:[
        {SubjectName: "Math", score: "A"},
        {SubjectName: "History", score: "C"},
    ]
})

showStudent();