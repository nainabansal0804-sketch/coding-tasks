// Task 3: Student Score Analysis

let students = [
  { name: 'Alice', age: 22, scores: [78, 85, 92] },
  { name: 'Bob',   age: 20, scores: [88, 90, 76] },
  { name: 'Charlie', age: 21, scores: [95, 80, 85] }
];

function analyzeStudents(students) {
  let topStudent = null;
  let topAverage = -Infinity;

  for (let i = 0; i < students.length; i++) {
    const student = students[i];
    const total = student.scores.reduce((sum, score) => sum + score, 0);
    const average = total / student.scores.length;

    student.averageScore = parseFloat(average.toFixed(2));

    if (average > topAverage) {
      topAverage = average;
      topStudent = student;
    }
  }

  console.log("Student Averages:");
  for (let i = 0; i < students.length; i++) {
    console.log(`  ${students[i].name}: ${students[i].averageScore}`);
  }

  console.log(`Top Student: ${topStudent.name} with an average score of ${topStudent.averageScore}`);
}

analyzeStudents(students);
