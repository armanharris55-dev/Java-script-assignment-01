const students = [
{ name: "rahim uddin", roll: 1, marks: { bangla: 78, english: 65, math: 72, ict: 88 } },
{ name: "KARIMA akter", roll: 2, marks: { bangla: 85, english: 90, math: 74, ict: 95 } },
{ name: " tanvir hasan ", roll: 3, marks: { bangla: 55, english: 38, math: 61, ict: 70 } },
{ name: "nusrat JAHAN", roll: 4, marks: { bangla: 92, english: 88, math: 97, ict: 99 } },
{ name: "sabbir ahmed ", roll: 5, marks: { bangla: 40, english: 52, math: 28, ict: 48 } }
];

const schoolName = "CJ High School";
let examYear = 2026;
let isPublished = true;

console.log(schoolName, typeof schoolName);
console.log(examYear, typeof examYear);
console.log(isPublished, typeof isPublished);

function getTotal(marks) {
  let total = 0;
  for (const subject in marks) {
    total += marks[subject];
  }
  return total;
}

function getAverage(marks) {
  let subjectCount = 0;
  for (const subject in marks) {
    subjectCount++;
  }
  return getTotal(marks) / subjectCount;
}

function hasFailed(marks) {
  for (const subject in marks) {
    if (marks[subject] < 33) {
      return true;
    }
  }
  return false;
}

function getGrade(average, failed) {
  if (failed || average < 33) {
    return "F";
  } else if (average >= 80) {
    return "A+";
  } else if (average >= 70) {
    return "A";
  } else if (average >= 60) {
    return "A-";
  } else if (average >= 50) {
    return "B";
  } else if (average >= 40) {
    return "C";
  } else {
    return "D";
  }
}

function formatName(name) {
  const words = name.trim().toLowerCase().split(" ");
  const formattedWords = [];
  for (const word of words) {
    formattedWords.push(word.charAt(0).toUpperCase() + word.slice(1));
  }
  return formattedWords.join(" ");
}

function makeStudentId(roll) {
  return `CJ-${examYear}-${String(roll).padStart(3, "0")}`;
}

let topperName = "";
let topperAverage = -1;
const passedStudents = [];
const failedStudents = [];

for (const student of students) {
  const studentName = formatName(student.name);
  const total = getTotal(student.marks);
  const average = getAverage(student.marks);
  const grade = getGrade(average, hasFailed(student.marks));

  console.log(`${makeStudentId(student.roll)} | ${studentName}
Total: ${total} | Average: ${average.toFixed(2)} | Grade: ${grade}
------------------------------`);

  if (average > topperAverage) {
    topperAverage = average;
    topperName = studentName;
  }

  if (grade === "F") {
    failedStudents.push(studentName);
  } else {
    passedStudents.push(studentName);
  }
}




console.log(`Topper: ${topperName} (${topperAverage.toFixed(2)})`);
console.log(`Pass: ${passedStudents.length} জন -> ${passedStudents.join(", ")}`);
console.log(`Fail: ${failedStudents.length} জন -> ${failedStudents.join(", ")}`);
