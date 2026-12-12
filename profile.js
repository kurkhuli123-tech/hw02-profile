// profile.js -  My profile card.
const firstName = "Darejan";
const lastName = "Kurkhuli";
const city = "Tbilisi";
let age = 37;
let sessionsDone = 2;
const isStudent = true;
sessionsDone = sessionsDone + 1;
console.log(`====================
  My Profile Card
====================
Name: ${firstName} ${lastName}
City: ${city}
Age: ${age}
Completed sessions: ${sessionsDone}
Student: ${isStudent}
====================`);
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);
