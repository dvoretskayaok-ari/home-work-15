console.log('Домашнє завдання 15');

/*
 * Завдання 1. Створити userObj з полями firstName, lastName та age.
 * Перевірка: console.log(userObj)
 */

// TODO: userObj
console.log('Завдання 1.');
const userObj = {
    firstName: 'John',
    lastName:  'Smith',
    age: 29,
}
console.log('userObj:', userObj);

/*
 * Завдання 2. Додати userObj.fullName(), що повертає ім'я та прізвище через пробіл.
 * Очікувано: userObj.fullName() === 'John Smith'
 */

// TODO: fullName
console.log('Завдання 2.')
userObj.fullName = function () {
    return userObj.firstName + ' ' + userObj.lastName;
}
console.log('userObj.fullName:', userObj.fullName());

/*
 * Завдання 3. defUpperStr(str) повертає рядок у верхньому регістрі.
 * Без аргументу повертається 'DEFAULT TEXT'. Не використовувати if.
 */

// TODO: defUpperStr
console.log('Завдання 3.');
function defUpperStr(str) {
    return (str || 'DEFAULT TEXT').toUpperCase();
}
console.log('defUpperStr(привіт):', defUpperStr('привіт!'));
console.log('defUpperStr():', defUpperStr());
/*
 * Завдання 4. evenFn(n) повертає парні числа 1..n через for.
 * Для від'ємного або нечислового n повертається [].
 * Очікувано: evenFn(10) → [2, 4, 6, 8, 10]
 */

// TODO: evenFn
console.log('Завдання 4.');
console.log('evenFn(n)');

function evenFn(n) {
    const arr =[];
    
    if (typeof n !== 'number' || !Number.isFinite(n) || n < 1) {
    return [];
    }
    for (let i = 1; i <= n; i++) {
        if (i %2 === 0) {
            arr.push(i);
        }
    }
        return arr;
}
console.log('evenFn(10):', evenFn(10));
console.log('evenFn(15):', evenFn(15)); 
console.log('evenFn(1):', evenFn(-1));
console.log('evenFn("10"):', evenFn('10'));
console.log('evenFn(Infinity):', evenFn(Infinity));

console.log('oddFn(n)');

/*
 * Завдання 5. weekFn(n) використовує switch для числових цілих днів 1..7.
 * Для дробу, рядка або числа поза межами повертається null.
 */

// TODO: weekFn
console.log('Завдання 5.:');

function weekFn(n) {
    if (typeof n !== 'number' || !Number.isInteger(n) || n > 7 || n < 1) {
    return null; }
    switch (n) {
        case 1:
           return 'Понеділок';
        case 2:
            return 'Вівторок';
        case 3:
            return 'Середа';
        case 4:
            return 'Четвер';
        case 5:
            return "П'ятниця";
        case 6:
            return 'Субота';
        case 7:
            return 'Неділя';
        default:
            return null;
        }    
}
console.log('weekFn(3):', weekFn(3));
console.log('weekFn(9):', weekFn(9));
console.log("weekFn('2'):", weekFn('2'));
console.log('weekFn(2.5):', weekFn(2.5));

/*
 * Завдання 6. ageClassification(n) використовує читабельний if/else.
 * < 0 → null; 0..24 → 'Дитинство'; >24..44 → 'Молодість';
 * >44..65 → 'Зрілість'; >65..75 → 'Старість'; >75..90 → 'Довголіття';
 * >90..122 → 'Рекорд'; >122 → null.
 * Вкладені тернарні вирази не є вимогою.
 */

// TODO: ageClassification

console.log('Завдання 6.')

function ageClassification(n) {
    if (typeof n !== 'number' || Number.isNaN(n) || n < 0 || n > 122) {
        return null;      
    }
    if (n >= 0 && n <= 24) {
        return 'Дитинство';
    }
    if (n > 24 && n <= 44) {
        return 'Молодість';
    }
    if (n > 44 && n <= 65) {
        return 'Зрілість';
    }
    if (n > 65 && n <= 75) {
        return 'Старість';
    }
    if (n > 75 && n <= 90) {
        return 'Довголіття';
    }
    else {
        return 'Рекорд';
    }
}
ageClassification(0) === 'Дитинство';
console.log('ageClassification(0) === Дитинство:', ageClassification(0) === 'Дитинство');
ageClassification(24) === 'Дитинство';
console.log('ageClassification(24) === Дитинство:', ageClassification(24) === 'Дитинство');
ageClassification(24.01) === 'Молодість';
console.log('ageClassification(24.01) === Молодість:', ageClassification(24.01) === 'Молодість');
ageClassification(122) === 'Рекорд';
console.log('ageClassification(122) === Рекорд:', ageClassification(122) === 'Рекорд');
ageClassification(122.01) === null;
console.log('ageClassification(122.01) === null:', ageClassification(122.01) === null);
console.log('ageClassification(-1):', ageClassification(-1));
console.log("ageClassification('28'):", ageClassification('28'));
console.log('ageClassification(NaN):', ageClassification(NaN));

ageClassification(44.01) === 'Зрілість';
console.log('ageClassification(44.01) === Зрілість:', ageClassification(44.01) === 'Зрілість');

ageClassification(65.01) === 'Старість';
console.log('ageClassification(65.01) === Старість:', ageClassification(65.01) === 'Старість');

ageClassification(75.01) === 'Довголіття';
console.log('ageClassification(75.01) === Довголіття:', ageClassification(75.01) === 'Довголіття');

/*
 * Контрольні приклади. Кожна перевірка має надрукувати true:
 * ageClassification(0) === 'Дитинство'
 * ageClassification(24) === 'Дитинство'
 * ageClassification(24.01) === 'Молодість'
 * ageClassification(122) === 'Рекорд'
 * ageClassification(122.01) === null
 */

/*
 * Завдання 7. oddFn(n) повертає непарні числа 1..n через while.
 * Для від'ємного або нечислового n повертається [].
 */

// TODO: oddFn
console.log('Завдання 7.');
function oddFn(n) {
    const arr = [];

    if (typeof n !== 'number' || !Number.isFinite(n) || n < 1) {
    return [];
    }
       let i = 1;
       while (i <= n ) {
       arr.push(i);
       i +=2; 
    }
    return arr;
}
console.log('oddFn(10):', oddFn(10));
console.log('oddFn(15):', oddFn(15)); 
console.log('oddFn(1):', oddFn(-1));
console.log('oddFn("10"):', oddFn('10'));
console.log('oddFn(Infinity):', oddFn(Infinity));

/*
 * Завдання 8. mainFunc(a, b, cb) перевіряє тип cb; якщо це не функція,
 * повертає false, інакше повертає cb(a, b). Додати cbRandom, cbPow, cbAdd.
 * Приклади: mainFunc(2, 5, cbPow) → 32; mainFunc(2, 5, cbAdd) → 7.
 */

// TODO: callbacks
console.log('Завдання 8.');
function mainFunc(a, b, cb) {
    if (typeof cb !== 'function') {
        return false;
    }
    return cb(a, b);
}

function cbRandom(a, b) {
    const min = Math.min(a, b);
    const max = Math.max(a, b);
    return Math.floor(Math.random()*(max - min + 1)) + min;
}
function cbAdd(a, b) {
    return a + b;
}
function cbPow(a, b) {
    return Math.pow(a, b);
}
console.log('cbAdd(2, 5):', mainFunc(2, 5, cbAdd));
console.log('cbPow(2, 5):', mainFunc(2, 5, cbPow));
console.log('cbRandom (20, 30):', mainFunc(20, 30, cbRandom));
console.log('not a function:', mainFunc(20, 30, 'not a func'));