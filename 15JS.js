// 1. Примеры известных объектов
console.log("1. Примеры встроенных объектов:");
console.log("Число Пи:", Math.PI);
let fruits = new Array("Яблоко", "Банан", "Апельсин");
console.log("Массив фруктов:", fruits);
let now = new Date();
console.log("Текущая дата и время:", now);

// 2. Создание пользовательского объекта
console.log("\n2. Создание пользовательского объекта:");
let car = {
  brand: "Toyota",
  model: "Camry",
  year: 2021,
  isElectric: false,
  features: ["Кондиционер", "Парктроник", "Кожаный салон"],
  engine: {
    volume: 2.5,
    horsepower: 203
  },
  startEngine: function() {
    return `${this.brand} ${this.model} завелась! Врррр!`;
  }
};
console.log("Объект car создан:", car);

// 3. Доступ к свойствам объекта
console.log("\n3. Доступ к свойствам объекта:");
console.log("Марка машины (через точку):", car.brand);
let propertyName = "model";
console.log("Модель машины (через скобки):", car[propertyName]);
car["color of the car"] = "синий";
console.log("Цвет машины (сложное свойство):", car["color of the car"]);

// 4. Удаление свойства
const book = {
  title: 'Война и мир',
  author: 'Лев Толстой',
  pages: 1274,
  isFinished: true,
  usersReading: [1946, 1293, 7743]
}

delete book.usersReading
delete book['isFinished']

console.log(book)

// 5. Проверка существования свойства
console.log("\n5. Проверка существования свойства:");
console.log("'brand' in car:", 'brand' in car);
console.log("'isElectric' in car:", 'isElectric' in car);
console.log("car.hasOwnProperty('brand'):", car.hasOwnProperty('brand'));
console.log("car.hasOwnProperty('toString'):", car.hasOwnProperty('toString'));

// 6. Перебор свойств объекта
console.log("\n6. Перебор свойств объекта (for...in):");
for (let key in car) {
  if (car.hasOwnProperty(key)) {
    let value = car[key];
    console.log(`Ключ: ${key}, Значение: ${JSON.stringify(value)} (Тип: ${typeof value})`);
  }
}
console.log("\nПолучение только ключей (Object.keys):", Object.keys(car));