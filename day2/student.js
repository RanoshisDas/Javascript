let students = [
  { name: "Ranoshis", marks: 85 },
  { name: "Aniket", marks: 45 },
  { name: "Sudip", marks: 70 }
];

let passedStudents = students.filter(student => student.marks >= 50)

let totalMarks = students.reduce((sum, student) => sum + student.marks, 0)
let average = totalMarks / students.length

console.log("Passed Students:", passedStudents)
console.log("Average Marks:", average.toFixed(2))

totalMarks= passedStudents.reduce((sum,student)=> sum+student.marks,0)
average=totalMarks/passedStudents.length
console.log("Average Marks of Passed Students:", average.toFixed(2))
