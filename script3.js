// Опис ДЗ: Перевірка теорії ймовірності. 
// Напишіть функцію яка буде генерувати певну кількість випадкових чисел в діапазоні від 100 до 1000 включно. 
// Порахувати кількість парних та непарних серед них. 
// Обчислити відсоткове співвідношення - чи буде воно близьке до 50%50? 
// Приклад функції checkProbabilityTheory(count). 
// Парметр count буде вказувати скільки разів буде генеруватися випадкове число.

// Умови виконання ДЗ

// Функція виводить інформацію
// Кількість згенерованих чисел: кількість чисел
// Парних чисел: кількість парних чисел
// Не парних чисел: кількість не парних чисел
// Відсоток парних до не парних:
// Не використовувати функції або інші матеріали які ми не вивчали
// Намагайтесь робити ДЗ самостійно та не дивитися будьякі підказки
// Будь ласка, надайте наступні дані для перевірки вашої роботи:

// Створіть гілку js_homework4.
// Додати туди ваше домашне завдання
// Вислати вашу гілку

"use strict";

// Функція для перевірки теорії імовірності
function checkProbabilityTheory(count) {
    if (!Number.isInteger(count) || count <= 0) {
        console.log("Error: the quantity must be a positive integer ");
        return;
    }
    
    let evenCount = 0;  // к-сть парних чисел
    let oddCount = 0;   // к-сть непарних чисел
    
    const min = 100;
    const max = 1000;
    
    // Генерація випадкових чисел (діапазон: 100-1000)
    for (let i = 0; i < count; i++) {
        let randomNumber = Math.floor(Math.random() * (max - min + 1) + min);
        
        // Перевірка на парність
        if (randomNumber % 2 === 0) {
            evenCount++;
        } else {
            oddCount++;
        }
    }
    
    const evenPercentage = (evenCount / count) * 100;
    const oddPercentage = (oddCount / count) * 100;
    
    // Результати
    console.log("=".repeat(50));
    console.log("RESULTS OF THE VERIFICATION OF PROBABILITY THEORY:");
    console.log("=".repeat(50));
    console.log(`Number of generated numbers: ${count}`);
    console.log(`Even counts: ${evenCount}`);
    console.log(`Odd counts: ${oddCount}`);
    console.log(`Ratio of even numbers to odd numbers: ${evenPercentage.toFixed(2)}% до ${oddPercentage.toFixed(2)}%`);
    console.log("=".repeat(50));
}

checkProbabilityTheory(350);

