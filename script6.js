// Опис ДЗ: В нас є масив об'єктів в яких міститься email.

// Copy code
// var arr = [
//     {
//         userName:"Test",
//         lastName:"Test",
//         email:"test.test@gmail.com"
//     },
//     {
//         userName:"Dmitro",
//         lastName:"Porohov",
//         <email:"dmitro.porohov@yahoo.com>"
//     },
//     {
//         userName:"Andrii",
//         lastName:"",
//         email:"andrii@mail.ru" // Нам такі не підходять
//     },
// ];
// У нас параноя, ми не довіряємо жодним адресам, окрім зареєстрованих на доменах gmail.com та yahoo.com.

// За допомогою регулярного виразу створіть масив з адресами, гідними довіри. 
// Постарайтеся також зробити просту валідацію до @

// одне, або два слова які можуть містити (латинські букви, цифри) яке може бути розділене крапкою.
// Умови виконання ДЗ

// Не використовувати функції або інші матеріали які ми не вивчали
// Намагайтесь робити ДЗ самостійно та не дивитися будьякі підказки
// Будь ласка, надайте наступні дані для перевірки вашої роботи:

// Створіть гілку js_homework7.
// Додати туди ваше домашнє завдання
// Вислати вашу гілку


var arr = [
    {
        userName:"Test",
        lastName:"Test",
        email:"test.test@gmail.com"
    },
    {
        userName:"Dmitro",
        lastName:"Porohov",
        email:"dmitro.porohov@yahoo.com"
    },
    {
        userName:"Andrii",
        lastName:"",
        email:"andrii@mail.ru" // Нам такі не підходять
    },
];

var emailPattern = /^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)?@(gmail\.com|yahoo\.com)$/;
var ValidEmail = [];

for (var i = 0; i < arr.length; i++){
    var email = arr[i].email;
    if (emailPattern.test(email)) {
        ValidEmail.push(email);
    }
}

console.log(ValidEmail);
