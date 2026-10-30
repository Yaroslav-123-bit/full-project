// console.log(
//   "JS #1. Домашнє завдання. Основи JavaScript: Працюємо зі змінними, типами даних"
// );

// /*
//  * #1
//  *
//  * Створіть змінні зі значеннями.
//  */

// // ім'я змінної: myNum, значення: 10
// // ім'я змінної: myStr, значення: 'some string'
// // ім'я змінної: myBool, значення: true
// // ім'я змінної: myArr, значення: 1, 2, 3, 4, 5
// // ім'я змінної: myObj, значення: first: 'First Name', last: 'Last Name'

// /*
//  * #2
//  *
//  * Відформатуйте ціле число, яке зберігається в змінній myNum, щоб отримати результат з 2 знаками після коми.
//  * Результат збережіть у змінній decimal2.
//  */

// // decimal2

// /*
//  * #3
//  *
//  * Створіть змінну myBigInt і запишіть в неї число 123n (BigInt).
//  * Потім збільште його на 1 та запищіть в цю ж саму змінну.
//  */

// // myBigInt
// //1 завдання
// let myNum = 10;
// let myStr = "some string";
// let myBool = true;
// let myArr = [1, 2, 3, 4, 5];
// let myObj = {
//   first: "First name",
//   last: "last name",
// };
// //2 ЗАВДАННЯ
// let decimal2 = myNum.toFixed(2);

// //3 завдання
// let myBigInt = 123n;
// myBigInt += 1n;

// console.log(myNum);
// console.log(myStr);
// console.log(myBool);
// console.log(myArr);
// console.log(myObj);
// console.log(decimal2);
// console.log(myBigInt);

// z;
// var userName = "JoeDone";
// var userAge = 30;
// var isUserLoggedIn = true;

// function updateUserProfile(name, age) {
//   userName = name;
//   userAge = age;
// }
// updateUserProfile("JaneDone", 28);
// const userName = "Yaroslav";
// const age = 20;
// const height = 177;
// const student = true;
// console.log(typeof userName, age, height, student);

// let a = 35;
// let b = 24;
// let c = 2;
// console.log(a + b * c);
// alert(1 + 2 + 3);
// console.log(alert);
//alert("Hello")[(1, 2)].forEach(alert);
// "use strict";
// alert('hello');
// let a = 23;
// let b=34;
// console.log(a+b);
/*
Змінні 
створювати змінні використовувати ключові слова let - створювати оголошувати змінні імям message 
Тепер можна поеласти деякі дані в цю змінну використовувати оператора присвоєння =
*/
// let message;
// message = "hello"; //збереження рядка hello у змінній message
// console.log(message);
// let message = "hello";
// alert(message);
// let user = "Yaroslav",
//   age = 25,
//   message = "hello";
// alert(user, message, age);
//багаторядковий спосіб трохи довший проте його легше читати
// let user = 'ivan';
// let age = 25;
// let message = 'hello';
//оголошувати змінні в такому багаторядковому стилі
// let user = "Ivan",
//   age = 25,
//   message = "hello";
/*
var замість let ключове слово var майже таке як let воно теж оголошує змінну фле дещо іншим застарілим способом.є деякі відмінності між let i var але вони поки що не мають для нас значення
*/
// let hello = "hello";
// let message;
// //копіюємо hello з hello в message
// message = hello;
// //тепер дві змінні мають однакові дані
// alert(hello); //hello
// // alert(message); //hello
// let $ = 2;
// let _ = 4;
// let me$ = 5;
// let me_ = 6;
// alert($ + (_ % me$) * me_); //26
//зарезервовані  слова
//let let = 5; //не можна назвати змінну 'let' помилка
//let return = 5;//також не можна називати зміну 'return' помилка
//Створення змінної без використанняse strict
//Зазвичай нам потрібно оголосити змінну перед її використанням. Але в старі часи було технічно можливим створити змінну простим присвоєнням значення, без використання let. Це все ще працює, якщо не вмикати суворий режим у наших скриптах для підтримання сумісності зі старими сценаріями.
// 'use strict' в цьому прикладі не використовуєтться
//num = 5; // якщо змінна 'num' не існувала її буде створено
//alert(num); //5
//"use strict";
//num = 5; //помилка num не оголошено
/*Константи
Щоб оголосити константу (незмінювану) змінну, використовуйте ключове слово const замість let:
Змінні оголошені за допомогою const називаються константами Їхні значення не можна перепризначити Спроба це зробити призведе до полки*/
//const myBirthday = "18.12.2005";
//myBirthday = "20.11.2005"; //помилка не можна перевизначити константу
/*змінна еіколи не буде змінюватися він може оголосити через const що гарантує
постійність і буде зрозуміле для кожного*/
//Константи в верхньому регістрі
/**/
// const COLOR_RED = "#F00";
// const COLOR_GREEN = "#0F0";
// const COLOR_BLUE = "#00F";
// const COLOR_ORANGE = "#FFF7F00";
// // коли потрібно вибрати колір
// let color = COLOR_BLUE;
// alert(color); //#FF7F00
// const NICK_NAME1 = "IVAN";
// const NICK_NAME2 = "VOVA";
// const NICK_NAME3 = "VI";
// let nick = NICK_NAME1;
// alert(nick);
//const pageLoadTime = /*час потрачений на завантаження вебсторінки*/;
//let admin; // let admin name; // можна оголошувати дві змінні
//name = "Ivan";
//admin = name;
//alert(admin);
// const planetLand = "Lant";
// const planetMars = "Mars";
// let planet = planetMars;
// alert(planet);
//Типи даних
// let massage = "hello";
// message = 12345;
//--------------------
/*Зворотні лапки є розширенням функціональності. Вони дають змогу вбудовувати змінні та вирази в рядок, обрамляючи їх в ${…}, наприклад*/
//let name = "Yaroslav";
//вбудований змінна
//alert(`Hello,${name}e!`);
//вбудований вираз
//alert(`result: ${1 + 4}`);
/*будевовий або логічний тип boolean true(істинна) false(хиба)
використовується для зберігання значень так\ні */
//let nameFieldChecked = true;
//let ageFieldChecked = false;
//let isGreater = 4 > 1;
//alert(isGreater, isNumber);
/*значення  null
воно формує окремий власний тип який містить лише значення null*/
//let age = null;
//alert(age);
/*значення undefined
Спеціальне значення undefined також стоїть окремо. Воно представляє власний тип, подібний до “null”.

undefined означає, що “значення не присвоєно”.

Якщо змінна оголошена, але їй не присвоєне якесь значення, тоді значення такої змінної буде undefined*/
//let age ;
//alert=(age);//буде тут показувати undefined бо саме значення нема присвоєння
//let age = 100;
//age = undefined; //тут буде змінюватися значенння на undefoned
//alert(age); //undefined
/*обєкти jbject та символи symbol
object- особловим типом  що може бути як рядок число ібо інше
symbol - використовується для створення унікальних індетифікаторів в обєктів*/
//оператор typeof
//typeof буде повертати тип аргумента
// typeof undefined //undefined
// typeof 0//number
// typeof 10n//bigint
// typeof true//boolean
// typeof "foo"//string
// typeof Symbol("id");//symbol
//typeof Math//object(1)
//typeof null//object (2)
//typeof alert// function (3)
//let name = "Ярослав";
//alert(`hello ${1}`); // hello 1
//alert(`hello ${"name"}`); //hello name
//alert(`hello ${name}`); //hello Yaroslav
//----------------------------
//Взаємодія alert prompt confirm
/*функція promt приймає два аргументи
воно показує модальне вікно з текстовим повідомленням полем куди відвідувач може ввести тексти
та кнопками як ОК\Скасувати
title - тукст який буде відображатися для відвідувача
default - необовязковий другий параметр початкове значення для поля введення тексту*/
//result = prompt(title, [default]);
//let age = prompt("Скільки вам років", 100);
//alert(`Вам ${age} років`);
//let name = prompt("Як вас звати");
//let age = prompt("Скільки вам років", 100);
//alert(`Вас звати ${name}`);
//alert(`Вам ${age}`);
/*confirm - показує модальне вікно з питанням question та двома кнок=пками ок та скасувати*
true-ok false-скасувати*/
//let isBos = confirm("You are boss");
//alert(isBos); //і вибираємо що так чи ні
// let name = prompt("Як вас звати");
// let age = prompt("Скільки вам років", 100);
// let isStudentoverTeacher = "Ви студент чи учитель";
// alert(`Вітаю user ${name}`);
// alert(`вік:${age}`);
// alert(`User_variant ${isStudentoverTeacher}`);
//---------------------------------------------------
//Перетворення типу
//Перетворення на рядок
// let value = true;
// alert(typeof value); // it is boolean
// value = String(value); //заразvalue - це рядок правильного
// alert(typeof value); // its string
//Перетворення на число
//let str = "123";
//alert(typeof str); //string
//let num = Number(str); //буде число 123 бо воно стає
//alert(typeof num); // number
//let age = Number("дозвільний рядок замість числа");
//alert(age); //NaN воно буде перетворюватися на помилку
//alert(Number(" 123")); //123
//alert(Number("123z")); //NaN тут помилка в z бо читує як лише число а в цьому рядку у нас символ
//alert(Number(true));//1 правильно
//alert(Number(false));//0 не правильно
//Перетворення на булевий тип
/*булеве перетворення є найпростішим воно відбувається в логічних операціях
правилами перетворення такі:Значення які інтуїтивно порожні такі як 0 порожній рядок
null,udefined over NaN буде ставатися false
Інші значення стають true*/
// alert(Boolean(1)); //true
// alert(Boolean(0)); //false
// alert(Boolean("hello")); //true
//alert(Boolean("")); //false
/*Базові оператори математика*/
//Терміни унарний бінарний операнд
