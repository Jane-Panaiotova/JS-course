// Опис ДЗ: Припустимо, у нас є об'єкт, властивості якого — назва послуги та її вартість:

// Copy code
// var services = {
// "стрижка": "60 грн",
// "гоління": "80 грн",
// "Миття голови": "100 грн"
// };

// Послуги можуть додаватися по ходу роботи:

// Copy code
// services['Розбити скло'] = "200 грн";
// Умови виконання ДЗ

// Створити метод price(), який обчислює та повертає загальну вартість наданих послуг.
// Створити метод minPrice(), який повертає мінімальну ціну.
// Створити метод maxPrice(), який повертає максимальну ціну.
// Будь ласка, надайте наступні дані для перевірки вашої роботи:

// Створіть гілку js_homework5.
// Додайте в неї виконане завдання.
// Надішліть вашу гілку.

"use strict"

// Список послуг:
var services = {
    "стрижка": "60 грн",
    "гоління": "80.50 грн",
    "Миття голови": "100.20 грн"
};

// Нові послуги:
services['Розбити скло'] = "200 грн";
services['Клінінг'] = "400.50 грн";

// Функція для загальної суми:
services.price = function() {
    var total = 0;
    
    for (var key in services) {
        var value = services[key];
        var priceNumber = parseFloat(value);
        
        // Перевіряємо чи це число (не функція)
        if (isNaN(priceNumber) == false) {
            total = total + priceNumber;
        }
    }
    
    return total.toFixed(2) + " грн";
};

// Функція для мінімальної ціни:
services.minPrice = function() {
    var minPrice = Infinity;
    
    for (var key in services) {
        var value = services[key];
        var priceNumber = parseFloat(value);
        
        if (isNaN(priceNumber) == false) {
            if (priceNumber < minPrice) {
                minPrice = priceNumber;
            }
        }
    }
    
    return minPrice.toFixed(2) + " грн";
};

// Функція для максимальної ціни:
services.maxPrice = function() {
    var maxPrice = -Infinity;
    
    for (var key in services) {
        var value = services[key];
        var priceNumber = parseFloat(value);
        
        if (isNaN(priceNumber) == false) {
            if (priceNumber > maxPrice) {
                maxPrice = priceNumber;
            }
        }
    }
    
    return maxPrice.toFixed(2) + " грн";
};

// Результати:
console.log("Загальна вартість:", services.price());
console.log("Мінімальна ціна:", services.minPrice());
console.log("Максимальна ціна:", services.maxPrice());