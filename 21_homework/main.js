/*
function showMessage() {
  alert("Hello");
}
showMessage();
showMessage();
*/
//Локальні змінні це як оголошення в функції доступного лише тілі цієї функції
/*
function showMessage() {
  let message = "Hello, JS"; // локальна змінна
}
showMessage(); //призив "Hello, Js"
alert(message); //<-- Помилка Змінна недоступна поза функції
*/
//Зовнішні змінні - функція може використовувати як зовнішню змінню
/*
let userName = "Yaroslav";
function showMessage() {
  let message = "Hello" + userName;
  console.log(message);
}
showMessage(); // Вивід Hello Yaroslav
*/
// //Функція сає повний доступ до зовнішньої змінної і це може її змінювати
// let userName = "Yaroslav";
// function showMessage() {
//   userName = "Vitalik";
//   let message = "...." + userName;
//   alert(message);
// }
// alert(userName); // Yaroslav перше що буде викликатися функцією showMessage
// showMessage();
// alert(userName); //Vitalik значення було змінено після виклику функції showMessage
/*Параметри 
Можемо передати в функцію довільні дані використовуючи параметри
функція має два параметри from і text*/
// function showMessage(from, text) {
//   alert(from + ": " + text);
// }
// showMessage("Anna", "Hello!");
// showMessage("Anna", "How are you do?");
/*викликається функція з параметрами (*) та (**) відбувається копіювання значень пара-
метрів в локальній змінні from та text ці змінні використовувати
Ось це один приклад маємо змінну from яку передаємо в функцію
функція змінює значення from проте ця зміни не видно назовні тому що функція завжди
отримує копію значення 
*/
// function showMessage(from, text) {
//   from = "*" + from + "*"; //прикрашаємо 'from'
//   alert(from + ": " + text);
// }
// let from = "Anna";
// showMessage(from, "Hello"); // *Anna*: Hello
// //значення 'from' те саме функція змінила локальну копію
// alert(from);
/*параметри- це змінна між дужками функції (використовується під час оголошення функції)
фргумент - це значення передане в функцію під час її виклику(використовується під час виконнання функції)
*/
/*
function showMessage(from, text = "щось вигляді тексту") {
  alert(from + " " + text);
}
showMessage("404");
function showMessage(from, text = anotherFunction()) {
  //anotherFunction() виконується лише якщо text не задано
  //результат виконання цієї функції присвоїться змінній text
}
Обчислення типових параметрів
в js типовий параметр обчисл.ється кожного разу еоли виклткається
функція без відповідного параметру. В прикладі як функція anotherFunction()
не виклечеться якщо буде задано параметр text. З іншого боку вона буде викликатися кожного
разу коли text відсутність
*/
/*
типові параметри у старому js коді
Наявна перевірка на undefined;
function showMessage(from, text) {
  if (text === undefined) {
    text = "текст повідомлення відсутній";
  }
  alert(from + ": " + text);
}
*/
//але можна укоротити за оператором ||
/*
function showMessage(from, text) {
  //це передбачає, що text == "" це те саме, що і його повна відсутність
  text = text || "і за це спростити текст і код";
}
*/
/*
альтернативні типові параметри / виникає необхібність значення длязмінних під час
виконання функції а не під час її оголошення. під час виконання функції ми можемо перевірити
чи параметр надано порівнюючи його з undefined
*/
// function showMessage(from, text) {
//   //...
//   if (text === undefined) {
//     //якщо параметр відсутній
//     text = "повідомлення...";
//   }
//   alert(text);
// }
// showMessage(); //порожнє повідомлення
//можна використати оператор ||
// function showMessage(text) {
//   //якщо text не задано (значення `undefined`) або `null`, тоді присвоїти рядок 'порожньо'
//   text = text || "пусто";
//   alert(text);
// }
// showMessage();
/*
ідтримують оператор null-злиття ??. Його краще використовувати, коли “майже false” значення, типу 0, мають вважатися за “нормальні”:
*/
// function showCount(count) {
//   alert(count ?? "?");
// }
// showCount(0); //0
// showCount(null); //невідоме
// showCount(); //невідоме
// function showFrier(count) {
//   alert(count ?? "лох");
// }
// showFrier(0);
// showFrier(null);
// showFrier();
/*Повернення значення \\ результаті функція може повертати назад значення в клд 
який викликав цю функцію\\ приклад ниже функція що сумує два значення */
// function sum(a, b) {
//   return a + b;
// }
// let result = sum(1, 2);
// alert(result); //3
/* директива return може бути в будь якому місці функції
коли виконання досягає цієї директиви функція зупиняється і в коді який викликав цю 
функцію повертається значення в прикладі вище result*/
//в одній функції може бути декілька директив return
// function checkAge(age) {
//   if (age >= 18) {
//     return true;
//   } else {
//     return confirm("дозвіл є?");
//   }
// }
// let age = prompt("скільки років?", 18);
// if (checkAge(age)) {
//   alert("Наданий доступ");
// } else {
//   alert("Доступ не надано");
// }
// можна використовувати return без значення призведе до негайного виходу функції
// function showMovie(age) {
//   if (!checkAge(age)) {
//     return;
//   }
//   alert("Показує по задано фільм");
// }
//
/*функція з порожнім return фбо без return і повертає undefined*/
// function doNothing() {
//   /*пусто*/
// }
// alert(doNothing() === undefined); //true
//порожній return це те саме що return undefined
// function doNothing() {
//   return;
// }
// alert(doNothing() === undefined); //true
//новий рядок між return правильному форматі
// return(
//   '00' + '11' + '33'
//   + '--' +
//   '+' * f(a) + f(b)
// )
//і це буде працювати
//найменування функціїї
/*
get...-повертають значення
calc..-щось обчислюють
creater..-щось створюють
check...-щось перевіряють і повертають булеве значення
-------
showMessage(..)     // показує повідомлення
getAge(..)          // повертає вік (якось його отримує або обчислює)
calcSum(..)         // обчислює суму і повертає результат
createForm(..)      // створює форму (і зазвичай її повертає)
checkPermission(..) // перевіряє доступ, повертає true/false
*/
/*
getAge-функція викликає alert з віком 
createForm-функція змінює документ додаючи форму до неї(а повинна лише створити форму і її вернути)
checkPermission-функція відображає повідомлення доступно надано/відхилено(а повинна лише повертати
  результат true/false)
*/
/*
функція == коментарі 
функції повинні бути короткими та робити щось одне якщо це щось велике в цьому випадку 
доцільно розділити таку функцію на декілька меншиих

*/
function showPrimes(n) {
  nextPrime: for (let i = 2; i < n; i++) {
    for (let j = 2; j < i; j++) {
      if (i % j == 0) continue nextPrime;
    }
    alert(i); //просте число
  }
}
