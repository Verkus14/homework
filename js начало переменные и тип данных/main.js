// Задача 1

const firsName = "Максим";
const lastName = "Нуждин";
const isStudent = true;

// Задача 2

const age = 16;
const currentYear = 2026;
const birthYear = currentYear - age;

console.log(birthYear);

// Задача 3

const aboutMe =
	"Меня зовут " +
	firsName +
	" " +
	lastName +
	", мне " +
	age +
	" лет. Я ученик курса: " +
	isStudent;

console.log(aboutMe);

// Задача 4.
let a = "123";
let b = +"456";
let c = Number("789");
let d = Boolean(0);
let e = Boolean(" ");
let result = a + b + c + d + e;

console.log(result);

// result = 123456789falsetrue
