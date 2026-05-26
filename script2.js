// Опис ДЗ: Написати функцію pow(x,y) яка буде приймати 2 цисла, 
// перше це число яке ми будемо зводити у ступінь, друге у яку ступінь.

// Наприклад pow(2,3) функція поверне значення 8.

// Умови виконання ДЗ

// Не використовувати **
// Не використовувати функції або інші матеріали які ми не вивчали
// Намагайтесь робити ДЗ самостійно та не дивитися будьякі підказки
// Будь ласка, надайте наступні дані для перевірки вашої роботи:

// Створіть гілку js_homework3.
// Додати туди ваше домашне завдання
// Вислати вашу гілку 



function pow(number, exponent){                         // 0 pow
    if (exponent === 0)
    return 1

    let result = 1;

    if (exponent > 0){                                  // positive pow 
    for(let i = 0; i < exponent; i++) {
        result *= number;}
    }

    else{                                               // Negative pow
        for (let i = -1; i >= exponent; --i) {
            result /=number;
        }
    }
    return result;
}

console.log(pow(2, 0));
console.log(pow(2, 8));
console.log(pow(2, 4));


function fractPow(number, exponent){                 // fractional pow - the first variant
    return Math.pow(number, exponent);
}

console.log(fractPow(3, 1/3));
console.log(fractPow(4, 1/5));
console.log(fractPow(2, 3/2));

function fractPow(number, exponent){                 // fractional pow - the second variant
    return number ** exponent;
}

console.log(fractPow(4, 1/2));
console.log(fractPow(5, 1/3));
console.log(fractPow(3, 6/2));



