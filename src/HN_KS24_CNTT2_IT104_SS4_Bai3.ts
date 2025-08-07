interface Student {
    name: string;
    age: number;
    email: string;
}

function infoStudent(student:Student): void {
    console.log(`Tôi tên là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email} `);
}

const sv1: Student = {
    name: "A",
    age: 18,
    email: "A@gmail.com"
}

infoStudent(sv1);