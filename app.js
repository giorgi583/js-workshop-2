// davaleba 1
let cumstomerInput = prompt("sheiyvanet asaki");
let convert = Number(cumstomerInput);
if (convert) {
  console.log(typeof convert, convert);
} else {
  console.log("araswori inputi");
}
// davaleba 2
let input2 = prompt("sheiyvanet ricxvi 0-dan 100-mde");
let number = Number(input2);
if (number - 10 > 50 && number - 10 < 80) {
  console.log("YES");
} else {
  console.log("NO");
}
// davaleba 3
if (number >= 10 && number <= 50) {
  if (number % 5 == 0) {
    console.log("5-is jeradia");
  } else {
    console.log("ar aris 5-is jeradi");
  }
} else {
  console.log("ar aris 5-is jeradi");
}
// davaleba 4
let number1 = prompt("sheiyvanet nebismieri ricxvi");

if (number1 > 0) {
  console.log("ricxvi dadebitia");
} else if (number1 == 0) {
  console.log("ricxvi udris nuls");
} else {
  console.log("ricxvi uaryofitia");
}
// davaleba 5
let tve = prompt("sheiyvanet romelime tvis shesabamisi ricxvi");
let tvisRicxvi = Number(tve);
switch (tvisRicxvi) {
  case 12:
  case 1:
  case 2:
    console.log("zamtari");
    break;
  case 3:
  case 4:
  case 5:
    console.log("gazafxuli");
    break;
  case 6:
  case 7:
  case 8:
    console.log("zafxuli");
    break;
  case 9:
  case 10:
  case 11:
    console.log("shemodgoma");
    break;
  default:
    console.log("araswori ricxvi");
}
// davaleba 6
let teams = [
  "Barcelona",
  "Liverpool",
  "Real Madrid",
  "Manchester City",
  "Bayern",
];
let firstElement = teams.shift();
teams.push(firstElement);
console.log(teams);

// davaleba 7
let teams1 = [
  "Barcelona",
  "Liverpool",
  "Real Madrid",
  "Manchester City",
  "Bayern",
  "Arsenal",
  "Chelsea",
  "Goris Dila",
  "Mimino",
  "Wnoris Milani",
  "Saburtalo"
];
let indexOfMimino = teams1.indexOf("Mimino");
if (indexOfMimino % 2 == 0) {
  console.log(indexOfMimino, "ricxvi luwia");
} else {
  console.log(indexOfMimino, "ricxvi kentia");
}

// davaleba 8
let myStudent = {
  name: "Student",
  age: 27,
  hasScolarship: false,
  gpa: 2.7,
  salary: [3000],
};
if (myStudent.hasScolarship) {
  myStudent.salary.push(500);
} else {
  if (myStudent.gpa > 3) {
    myStudent.hasScolarship = true;
  } else if (myStudent.gpa < 3) {
    myStudent.salary.splice(0, myStudent.salary.length);
  }
}
console.log(myStudent.salary);
