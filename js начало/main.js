// Задача 1

const number = 2;

if (number % 2 === 0) {
	console.log("четное");
} else {
	console.log("не четное");
}

// Задача 2

const age = 20;
let discount = age < 18 ? 10 : age <= 65 ? 20 : 30;

console.log(`Скидка ${discount}%`);

const age_2 = 66;
let discount_2;

switch (true) {
	case age_2 < 18:
		discount_2 = 10;
		break;
	case age_2 <= 65:
		discount_2 = 20;
		break;
	default:
		discount_2 = 30;
}

console.log(`Скидка ${discount_2}%`);

// Задача 3

// const userName = prompt("должность");
// const password = +prompt("Пароль");

// if ((userName === "admin" || userName === "user") && password === 123456) {
// 	console.log("Доступ разрешен");
// } else {
// 	console.log("Доступ запрещен");
// }

// Задача 4

const weight = +prompt("Вес", 0);
const Type = prompt("Тип доставки");

if (weight <= 0) {
	console.log("Некорректный вес посылки");
}

if (Type !== "Стандарт" && Type !== "Экспресс" && Type !== "Премиум") {
	console.log("Неверный тип доставки");
}

const cost = weight < 1 ? 5 : weight <= 5 ? 10 : 15;
console.log(`Стоимость ${cost}$`);

let coefficient = 0;

switch (Type) {
	case "Стандарт":
		coefficient = 1;
		break;
	case "Экспресс":
		coefficient = 1.5;
		break;
	case "Премиум":
		coefficient = 2;
		break;
}

const totalCost = cost * coefficient;

alert(`Итоговая стоимость доставки: ${totalCost}$`);
