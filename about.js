console.log('TechStore: JavaScript подключён');

const userName = 'Доолотбек';
const job = 'Студент';
const city = 'Бишкек';
const description = 'Живу студенческую жизнь';
let age = 18;
const isStudent = true;

console.log('Имя: ' + userName);
console.log('Профессия: ' + job);
console.log('Возраст: ' + age);
console.log('Студент: ' + isStudent);

document.querySelector('#profile-name').textContent = userName;
document.querySelector('#profile-job').textContent = job;
document.querySelector('#profile-city').textContent = city;
document.querySelector('#profile-age').textContent = age;
document.querySelector('#profile-student').textContent = isStudent ? 'да' : 'нет';
document.querySelector('#profile-bio').textContent = description;

const doneProjects = 3;
const newProjects = 4;
const months = 2;
const goalProjects = 7;
const hoursPerProject = 2;

const total = doneProjects + newProjects;
const left = goalProjects - total;
const totalHours = total * hoursPerProject;
const avgPerMonth = doneProjects / months;
const rest = total % 2;

console.log('Завершено проектов: ' + doneProjects);
console.log('Добавлено новых: ' + newProjects);
console.log('Всего проектов: ' + total);
console.log('Осталось до цели: ' + left);
console.log('Часов на все проекты: ' + totalHours);
console.log('Среднее за ' + months + ' мес.: ' + avgPerMonth);
console.log('Остаток от деления ' + total + ' на 2: ' + rest);

let counter = 5;      // = : counter = 5
counter += 2;         // += : 7
console.log('После += 2: ' + counter);
counter -= 1;         // -= : 6
console.log('После -= 1: ' + counter);
counter++;            // ++ : 7
console.log('После ++: ' + counter);
counter--;            // -- : 6
console.log('После --: ' + counter);

const numFromString = Number('5') + 2;
const strFromNumber = String(7) + '1';
console.log("Number('5') + 2: " + numFromString);
console.log('String(7) + "1": ' + strFromNumber);

document.querySelector('#stat-done').textContent = doneProjects;
document.querySelector('#stat-new').textContent = newProjects;
document.querySelector('#stat-total').textContent = total;
document.querySelector('#stat-left').textContent = left;
document.querySelector('#stat-hours').textContent = totalHours;
document.querySelector('#stat-avg').textContent = avgPerMonth;
document.querySelector('#stat-rest').textContent = rest;
document.querySelector('#stat-counter').textContent = counter;
document.querySelector('#stat-num').textContent = numFromString;
document.querySelector('#stat-str').textContent = strFromNumber;

const projectName = 'TechStore';

const nameLength = userName.length;
const projectUpper = projectName.toUpperCase();
const jobLower = job.toLowerCase();

console.log('Длина имени: ' + nameLength);
console.log('Название проекта: ' + projectUpper);
console.log('Профессия: ' + jobLower);

const sentenceConcat = 'Меня зовут ' + userName + ', я ' + jobLower + '.';
const sentenceTemplate = `Я ${userName}, работаю над проектом ${projectName} в городе ${city}.`;
console.log('Конкатенация: ' + sentenceConcat);
console.log('Шаблонная строка: ' + sentenceTemplate);

const labelEl = document.querySelector('#label-demo');
console.log('Текст до изменения: ' + labelEl.textContent);
labelEl.textContent = 'Моя профессия: ' + jobLower;

document.querySelector('#name-length').textContent = nameLength;
document.querySelector('#project-upper').textContent = projectUpper;
document.querySelector('#job-lower').textContent = jobLower;
document.querySelector('#sentence-concat').textContent = sentenceConcat;
document.querySelector('#sentence-template').textContent = sentenceTemplate;

console.log('typeof имени: ' + typeof userName);
console.log('typeof возраста: ' + typeof age);
console.log('typeof статуса: ' + typeof isStudent);

// "5" + 2 -> "52": оператор + со строкой склеивает, а не складывает
console.log("'5' + 2: " + ('5' + 2));
// Number("5") + 2 -> 7: строка сначала стала числом, поэтому обычное сложение
console.log("Number('5') + 2: " + (Number('5') + 2));
// Number("Привет") -> NaN (Not a Number): текст нельзя превратить в число
console.log("Number('Привет'): " + Number('Привет'));

const projectsCount = 5;
const experience = 8;
const projectsError = projectsCount < 0;

let level;
if (projectsError) {
    level = 'Ошибка: количество проектов не может быть отрицательным';
} else if (projectsCount === 0) {
    level = 'Нет проектов';
} else if (projectsCount <= 2) {
    level = 'Новичок';
} else if (projectsCount <= 5) {
    level = 'Начинающий разработчик';
} else if (projectsCount <= 10) {
    level = 'Продвинутый разработчик';
} else {
    level = 'Опытный разработчик';
}

let ageStatus;
if (age >= 18) {
    ageStatus = 'Совершеннолетний';
} else {
    ageStatus = 'Несовершеннолетний';
}

const canBeJunior = age >= 18 && experience >= 6 && projectsCount >= 3;
let juniorStatus;
if (projectsError) {
    juniorStatus = 'Нет данных: ошибка в количестве проектов';
} else if (canBeJunior) {
    juniorStatus = 'Может претендовать на Junior';
} else {
    juniorStatus = 'Пока не может претендовать на Junior';
}

document.querySelector('#level-projects').textContent = projectsCount;
document.querySelector('#level-name').textContent = level;
document.querySelector('#level-age').textContent = ageStatus;
document.querySelector('#level-junior').textContent = juniorStatus;

const userRole = 'student';
const isRegistered = true;
const basePrice = 10000;

const hasAccess = isRegistered && age >= 18 && (userRole === 'student' || userRole === 'teacher');
let accessMessage;
if (hasAccess) {
    accessMessage = 'Доступ разрешён';
} else if (!isRegistered) {
    accessMessage = 'Доступ запрещён: пользователь не зарегистрирован';
} else if (age < 18) {
    accessMessage = 'Доступ запрещён: пользователь несовершеннолетний';
} else {
    accessMessage = 'Доступ запрещён: подходит только статус student или teacher';
}

let discountPercent;
if (userRole === 'student') {
    discountPercent = 30;
} else if (userRole === 'teacher') {
    discountPercent = 20;
} else {
    discountPercent = 0;
}

const priceError = basePrice < 0;
const discountAmount = basePrice * discountPercent / 100;
const finalPrice = basePrice - discountAmount;

let priceBaseText;
let pricePercentText;
let priceDiscountText;
let priceFinalText;
if (priceError) {
    priceBaseText = 'Ошибка: цена не может быть отрицательной';
    pricePercentText = '—';
    priceDiscountText = '—';
    priceFinalText = '—';
} else {
    priceBaseText = basePrice + ' сом';
    pricePercentText = discountPercent + '%';
    priceDiscountText = discountAmount + ' сом';
    priceFinalText = finalPrice + ' сом';
}

document.querySelector('#access-status').textContent = accessMessage;
document.querySelector('#price-base').textContent = priceBaseText;
document.querySelector('#price-percent').textContent = pricePercentText;
document.querySelector('#price-discount').textContent = priceDiscountText;
document.querySelector('#price-final').textContent = priceFinalText;

const selectedType = document.querySelector('#projectType').value;
let categoryName;
let categoryDescription;
let categoryExample;

switch (selectedType) {
    case 'web':
        categoryName = 'Веб-сайт';
        categoryDescription = 'Сайт или веб-приложение, которое работает в браузере.';
        categoryExample = 'Интернет-магазин';
        break;
    case 'mobile':
        categoryName = 'Мобильное приложение';
        categoryDescription = 'Программа для смартфона или планшета.';
        categoryExample = 'Приложение доставки';
        break;
    case 'game':
        categoryName = 'Игра';
        categoryDescription = 'Интерактивный проект для развлечения.';
        categoryExample = '2D-платформер';
        break;
    case 'design':
        categoryName = 'UX/UI дизайн';
        categoryDescription = 'Проектирование внешнего вида и удобства интерфейса.';
        categoryExample = 'Макет в Figma';
        break;
    case 'other':
        categoryName = 'Другое';
        categoryDescription = 'Проект, который не относится к остальным категориям.';
        categoryExample = 'Собственный проект';
        break;
    default:
        categoryName = 'Категория не найдена';
        categoryDescription = '—';
        categoryExample = '—';
}

document.querySelector('#category-name').textContent = categoryName;
document.querySelector('#category-description').textContent = categoryDescription;
document.querySelector('#category-example').textContent = categoryExample;

// Проект считаем завершённым, если опыт не меньше 6 месяцев (как для Junior) и данные без ошибок
const isFinished = experience >= 6 && !projectsError;
const projectStatus = isFinished ? 'Завершён' : 'В разработке';

document.querySelector('#sum-name').textContent = userName;
document.querySelector('#sum-age').textContent = age + ', ' + ageStatus;
document.querySelector('#sum-projects').textContent = projectsCount;
document.querySelector('#sum-level').textContent = level;
document.querySelector('#sum-experience').textContent = experience + ' мес.';
document.querySelector('#sum-junior').textContent = juniorStatus;
document.querySelector('#sum-category').textContent = categoryName;
document.querySelector('#sum-description').textContent = categoryDescription;
document.querySelector('#sum-example').textContent = categoryExample;
document.querySelector('#sum-access').textContent = accessMessage;
document.querySelector('#sum-price').textContent = priceBaseText;
document.querySelector('#sum-discount').textContent = pricePercentText + ' / ' + priceDiscountText;
document.querySelector('#sum-final').textContent = priceFinalText;
document.querySelector('#sum-status').textContent = projectStatus;


// ==================== ЛАБОРАТОРНАЯ №8 ====================

// ===== Задание 1 =====
// Блоки в about.html: .hero, #about-dev, #statistics
// Будущие свойства объекта developer:
// 1) name  2) position  3) age  4) projectCount  5) monthsLearning  6) isAvailable

// ===== Задание 2 =====
const developer = {
    name: 'Доолотбек',
    position: 'Студент',
    age: 18,
    projectCount: 5,
    monthsLearning: 8,
    isAvailable: true,
    // ===== Задание 4 =====
    contacts: {
        email: 'doolotbek@example.com',
        phone: '+996700000000',
        city: 'Бишкек'
    }
};

console.log('Имя: ' + developer.name);
console.log('Профессия: ' + developer.position);

// ===== Задание 3 =====
console.log('typeof name: ' + typeof developer.name);
console.log('typeof age: ' + typeof developer.age);
console.log('typeof projectCount: ' + typeof developer.projectCount);
console.log('typeof isAvailable: ' + typeof developer.isAvailable);
// name — текст в кавычках, поэтому "string"; age и projectCount — числа без кавычек,
// поэтому "number"; isAvailable — true/false, поэтому "boolean".

// ===== Задание 4 =====
console.log('Email: ' + developer.contacts.email);
console.log('Телефон: ' + developer.contacts.phone);
console.log('Город: ' + developer.contacts.city);

// ===== Задание 5 =====
console.log(developer['name']);
console.log(developer['contacts']['city']);
// developer["name"] — ключ записан строкой "name", берём свойство name.
// developer[name] — name здесь переменная (её значение станет ключом);
// такой переменной нет, будет ошибка, либо ключ окажется другим.

// ===== Задание 6 =====
console.log('Прежняя профессия: ' + developer.position);
developer['position'] = 'JavaScript Developer';
developer['projectCount'] = developer['projectCount'] + 1;
developer['monthsLearning'] = developer['monthsLearning'] + 2;
console.log('Новая профессия: ' + developer.position);
console.log('Проектов: ' + developer.projectCount);
console.log('Месяцев обучения: ' + developer.monthsLearning);
// const защищает только переменную от переприсваивания, сам объект менять можно.

// ===== Задание 7 =====
developer.status = 'Учусь и работаю';
developer.contacts['telegram'] = '@student_demo';
console.log('Статус: ' + developer.status);
console.log('Telegram: ' + developer.contacts.telegram);

// ===== Задание 8 =====
console.log('"name" in developer: ' + ('name' in developer));
console.log('"portfolioUrl" in developer: ' + ('portfolioUrl' in developer));
console.log('"contacts" in developer: ' + ('contacts' in developer));
console.log('"email" in developer.contacts: ' + ('email' in developer.contacts));
// email лежит внутри вложенного объекта contacts, а не на верхнем уровне developer,
// поэтому "email" in developer был бы false, а проверять нужно в developer.contacts.

// ===== Задание 9 =====
developer.middleName = undefined;
developer.contacts.telegram = null;
console.log('"middleName" in developer: ' + ('middleName' in developer));
console.log('middleName === undefined: ' + (developer.middleName === undefined));
console.log('"telegram" in developer.contacts: ' + ('telegram' in developer.contacts));
console.log('telegram === null: ' + (developer.contacts.telegram === null));
// Ключи существуют, хотя значения undefined и null.

// ===== Задание 10 =====
developer.tempNote = 'Временная заметка';
delete developer.tempNote;
console.log('"tempNote" in developer: ' + ('tempNote' in developer));
console.log('developer.tempNote: ' + developer.tempNote);
// После delete ключа нет совсем (in даёт false), чтение даёт undefined.
// null — это ключ, который остаётся в объекте со значением null.

// ===== Задание 11 =====
document.querySelector('#developer-name').textContent = 'Привет! Я ' + developer.name + ' 👋';

// ===== Задание 12 =====
document.querySelector('#developer-position').textContent = developer.position;

// ===== Задание 13 =====
document.querySelector('#developer-city').textContent = 'Город: ' + developer.contacts.city;
document.querySelector('#developer-email').textContent = 'Email: ' + developer.contacts.email;

// ===== Задание 14 =====
document.querySelector('#stat-projects').textContent = developer.projectCount;
document.querySelector('#stat-experience').textContent = developer.monthsLearning;

// ===== Задание 15 =====
const availabilityEl = document.querySelector('#developer-availability');
if (developer.isAvailable === true) {
    availabilityEl.textContent = 'Открыт к новым проектам';
} else {
    availabilityEl.textContent = 'Сейчас не принимаю проекты';
}

// Проверка обоих состояний в Console (для страницы поменяй isAvailable выше на false)
const testAvailable = false;
if (testAvailable === true) {
    console.log('Открыт к новым проектам');
} else {
    console.log('Сейчас не принимаю проекты');
}


// ==================== ЛАБОРАТОРНАЯ №9 ====================

// ===== Задание 1 =====
// Уже выводятся через JS (лаба 8): имя и профессия в .hero, город, email и статус в #about,
// числа проектов и месяцев в #statistics (из объекта developer).
// Пока статичны: карточки услуг в #services-list (были в HTML), число навыков и список навыков.
// const не запрещает добавлять объекту новые свойства, поэтому developer.skills добавить можно.

// ===== Задание 2 =====
developer.skills = ['HTML', 'CSS', 'JavaScript', 'Git', 'Figma'];
console.log(developer.skills);
// typeof [] даёт "object": массив — особый вид объекта.

// ===== Задание 3 =====
console.log('Первый навык: ' + developer.skills[0]);
console.log('Третий навык: ' + developer.skills[2]);
console.log('Последний навык: ' + developer.skills[developer.skills.length - 1]);
// Индексы идут с 0, поэтому skills[5] — это шестой элемент (его нет, будет undefined).

// ===== Задание 4 =====
const oldSkill = developer.skills[2];
developer.skills[2] = 'TypeScript';
console.log('Было: ' + oldSkill + ', стало: ' + developer.skills[2]);
developer.skills[2] = 'JavaScript'; // возвращаем для следующих заданий
// const фиксирует переменную developer, но элементы массива внутри менять можно.

// ===== Задание 5 =====
// Элемент #skills-count добавлен в блок #skills-block в about.html
const skillsCountEl = document.querySelector('#skills-count');
skillsCountEl.textContent = developer.skills.length;
// Последний индекс = length - 1, потому что счёт начинается с 0, а length — это количество.

// ===== Задание 6 =====
const newLength = developer.skills.push('React');
console.log('Новая длина: ' + newLength);
console.log('Добавлен элемент: ' + developer.skills[developer.skills.length - 1]);
// push() возвращает новую длину массива, а не добавленный элемент.

// ===== Задание 7 =====
const removedSkill = developer.skills.pop();
console.log('Удалён навык: ' + removedSkill);
skillsCountEl.textContent = developer.skills.length;
console.log('Длина после pop: ' + developer.skills.length);
// pop() у пустого массива вернёт undefined.

// ===== Задание 8 =====
for (let i = 0; i < developer.skills.length; i++) {
    console.log(i + ': ' + developer.skills[i]);
}
// При i <= length последняя итерация даст skills[5] = undefined.

// ===== Задание 9 =====
let w = 0;
while (w < developer.skills.length) {
    console.log('while ' + w + ': ' + developer.skills[w]);
    w++;
}
for (const skill of developer.skills) {
    console.log('for...of: ' + skill);
}
// Если забыть w++, условие всегда истинно, и цикл станет бесконечным (вкладка зависнет).

// ===== Задание 10 =====
const skillsListEl = document.querySelector('#skills-list');
for (let i = 0; i < developer.skills.length; i++) {
    const badge = document.createElement('span');
    badge.classList.add('skill-badge');
    badge.textContent = developer.skills[i];
    skillsListEl.appendChild(badge);
}
// Заодно заполняем третью карточку статистики количеством навыков
document.querySelector('#stat-skills').textContent = developer.skills.length;

// ===== Задание 11 =====
developer.services = [
    { value: 'landing', icon: '◈', title: 'Лендинги', description: 'Современные одностраничные сайты с понятной структурой.' },
    { value: 'layout', icon: '▦', title: 'Адаптивная вёрстка', description: 'Аккуратные интерфейсы для телефона, планшета и компьютера.' },
    { value: 'interactive', icon: '⌘', title: 'Интерактивность', description: 'Кнопки, формы и динамические элементы — скоро на JavaScript.' }
];
console.log(developer.services[0].title);
console.log('Услуг: ' + developer.services.length);
// developer.services — массив, у него нет свойства title; title есть у каждого элемента.

// ===== Задание 12 =====
// Три статичных article удалены из #services-list в about.html, контейнер сохранён.
// Без id querySelector("#services-list") вернул бы null.

// ===== Задание 14 =====
// push() выполняется ДО цикла генерации, чтобы четвёртая карточка отрисовалась
developer.services.push({
    value: 'webapp',
    icon: '⚙',
    title: 'Веб-приложения',
    description: 'Разработка интерактивных веб-приложений.'
});
console.log('Услуг после push: ' + developer.services.length);

// ===== Задание 13 =====
const servicesListEl = document.querySelector('#services-list');
for (let i = 0; i < developer.services.length; i++) {
    const service = developer.services[i];

    const card = document.createElement('article');
    card.classList.add('service-card');

    const icon = document.createElement('span');
    icon.classList.add('service-icon');
    icon.textContent = service.icon;

    const number = document.createElement('span');
    number.classList.add('card-number');
    number.textContent = String(i + 1).padStart(2, '0');

    const title = document.createElement('h3');
    title.textContent = service.title;

    const description = document.createElement('p');
    description.textContent = service.description;

    const arrow = document.createElement('span');
    arrow.classList.add('card-arrow');
    arrow.textContent = '↗';

    // Все пять элементов добавляем в card, иначе они не станут соседями
    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(arrow);
    servicesListEl.appendChild(card);
}

// ===== Задание 15 =====
// Меняем title в массиве выше и перезагружаем страницу: карточка изменится.
// Массив и DOM не связаны: после отрисовки DOM не знает об изменениях массива,
// поэтому нужно заново выполнить код, который создаёт элементы.
// Цепочка: developer -> services -> for -> createElement -> appendChild.


// ==================== ЛАБОРАТОРНАЯ №10 ====================
// Функции: 15 заданий. Для DOM используются createElement, textContent, appendChild.

// ===== Задание 1 =====
function sayHello() {
    console.log('Привет, Growing Landing!');
}
sayHello();
sayHello();

// ===== Задание 2 =====
function greet(name) {
    console.log('Привет, ' + name + '!');
}
greet('Айбек');
greet('Алина');
// name — параметр (имя в объявлении функции), 'Айбек' и 'Алина' — аргументы (значения при вызове).

// ===== Задание 3 =====
function calculateTotal(price, quantity) {
    return price * quantity;
}
// Имя orderTotal, потому что переменная total уже есть в коде лабораторной №7
const orderTotal = calculateTotal(500, 3);
console.log('calculateTotal(500, 3): ' + orderTotal); // 1500

// ===== Задание 4 =====
function calculateDiscount(price, percent) {
    return price - price * percent / 100;
}
// Имя discountedPrice, потому что finalPrice уже есть в коде лабораторной №7
const discountedPrice = calculateDiscount(1000, 15);
console.log('calculateDiscount(1000, 15): ' + discountedPrice); // 850

// ===== Задание 5 =====
function printNumber() {
    console.log(10);
}
function returnNumber() {
    return 10;
}
const printResult = printNumber();   // в консоль выводится 10
const returnResult = returnNumber(); // 10 попадает в переменную
console.log('printNumber() вернула: ' + printResult);   // undefined
console.log('returnNumber() вернула: ' + returnResult); // 10
// console.log только показывает значение, return передаёт его наружу.
// Функция без return возвращает undefined.

// ===== Задание 6 =====
function getDeveloperInfo() {
    const info = 'Разработчик: ' + developer.name; // developer — из внешней области видимости
    return info;
}
console.log(getDeveloperInfo());
// console.log(info); // ReferenceError: info is not defined — info существует только внутри функции

// ===== Задание 7 =====
const getProjectCount = function () {
    return developer.projectCount;
};
console.log('Проектов: ' + getProjectCount());

// ===== Задание 8 =====
const getExperience = () => developer.monthsLearning;
console.log('Месяцев обучения: ' + getExperience());

// ===== Задание 9 =====
function first() {
    return 'JavaScript';
}
const second = function () {
    return 'JavaScript';
};
const third = () => 'JavaScript';
console.log(first(), second(), third());
// Function Declaration поднимается (hoisting) целиком: браузер запоминает её до выполнения кода,
// поэтому её можно вызвать выше строки объявления. Переменные const до строки объявления
// находятся в «временной мёртвой зоне» (TDZ), поэтому вызов раньше даст ReferenceError.

// ===== Задание 10 =====
function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log(i + ': ' + skills[i]);
    }
}
showSkills(developer.skills);

// ===== Задание 11 =====
function createSkillTag(skill) {
    const span = document.createElement('span');
    span.classList.add('skill-badge');
    span.textContent = skill;
    return span; // на страницу элемент добавит renderSkills
}

// ===== Задание 12 =====
function renderSkills(skills) {
    const container = document.querySelector('#skills-list');
    container.replaceChildren(); // очищаем, чтобы повторный вызов не создавал дубликаты
    for (let i = 0; i < skills.length; i++) {
        container.appendChild(createSkillTag(skills[i]));
    }
}
renderSkills(developer.skills);

// ===== Задание 13 =====
function createServiceCard(service, index) {
    const card = document.createElement('article');
    card.classList.add('service-card');

    const icon = document.createElement('span');
    icon.classList.add('service-icon');
    icon.textContent = service.icon;

    const number = document.createElement('span');
    number.classList.add('card-number');
    number.textContent = String(index + 1).padStart(2, '0');

    const title = document.createElement('h3');
    title.textContent = service.title;

    const description = document.createElement('p');
    description.textContent = service.description;

    const arrow = document.createElement('span');
    arrow.classList.add('card-arrow');
    arrow.textContent = '↗';

    // Лаба 13, задание 14: кнопка «Заказать», значение услуги лежит в data-service
    const orderBtn = document.createElement('button');
    orderBtn.type = 'button';
    orderBtn.classList.add('order-btn');
    orderBtn.dataset.service = service.value;
    orderBtn.textContent = 'Заказать';

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(orderBtn);
    card.appendChild(arrow);
    return card;
}

// ===== Задание 14 =====
function renderServices(services) {
    const container = document.querySelector('#services-list');
    container.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        container.appendChild(createServiceCard(services[i], i));
    }
}
renderServices(developer.services);

// ===== Задание 15 =====
// Четвёртая услуга уже добавлена в лабораторной №9, поэтому повторный push не нужен.
// Страховка: добавляем её только если в массиве всё ещё три услуги.
if (developer.services.length === 3) {
    developer.services.push({
        value: 'webapp',
        icon: '⚙',
        title: 'Веб-приложения',
        description: 'Разработка интерактивных веб-приложений.'
    });
}
renderSkills(developer.skills);
renderServices(developer.services);

// Меняем title одной услуги и заново вызываем renderServices: карточки обновились без дубликатов
developer.services[2].title = 'Интерактивные элементы';
renderServices(developer.services);
console.log('Карточек услуг на странице: ' + document.querySelectorAll('.service-card').length);


// ==================== ЛАБОРАТОРНАЯ №11 ====================
// События и интерактивность: тема, FAQ-аккордеон, слайдер отзывов.

// ===== Задание 1 =====
// Проверка страницы: кнопка темы, блок FAQ и блок отзывов на месте.
console.log('Кнопка темы: ' + (document.querySelector('.theme-toggle') !== null));
console.log('Блок FAQ: ' + (document.querySelector('#faq') !== null));
console.log('Блок отзывов: ' + (document.querySelector('#reviews') !== null));

// ===== Задание 2 =====
const themeBtn = document.querySelector('.theme-toggle');
console.log(themeBtn); // элемент найден, а не null

// ===== Задание 3, 4, 5 =====
// click -> toggle класса dark (стили тёмной темы в style.css) -> иконка, aria-label, aria-pressed
themeBtn.addEventListener('click', (event) => {
    console.log(event.type, event.target);

    document.body.classList.toggle('dark');

    const isDark = document.body.classList.contains('dark');
    themeBtn.textContent = isDark ? '☀' : '☾';
    themeBtn.setAttribute('aria-label', isDark ? 'Включить светлую тему' : 'Включить тёмную тему');
    themeBtn.setAttribute('aria-pressed', String(isDark));
});

// ===== Задание 6 =====
const faqQuestions = document.querySelectorAll('.faq-question');
console.log('Вопросов в FAQ: ' + faqQuestions.length); // 3
for (const button of faqQuestions) {
    console.log('Вопрос: ' + button.textContent.trim());
}

// ===== Задание 7 =====
// Разметка в about.html: каждый вопрос — button внутри .faq-item,
// у ответа свой id (faq-answer-1..3), у кнопки aria-controls с тем же id и aria-expanded="false".

// ===== Задание 8, 9, 10 =====
const faqItems = document.querySelectorAll('.faq-item');

// Одно место, где меняется состояние вопроса: класс active, aria-expanded и значок + / −
function setFaqState(item, isOpen) {
    const button = item.querySelector('.faq-question');
    const icon = item.querySelector('.faq-icon');
    item.classList.toggle('active', isOpen);
    button.setAttribute('aria-expanded', String(isOpen));
    icon.textContent = isOpen ? '−' : '+';
}

for (const button of faqQuestions) {
    button.addEventListener('click', () => {
        const item = button.closest('.faq-item');            // задание 8
        const willOpen = !item.classList.contains('active'); // повторный клик закрывает

        for (const other of faqItems) {                      // задание 9: закрываем все
            setFaqState(other, false);
        }
        setFaqState(item, willOpen);                         // задание 10
    });
}

// ===== Задание 11 =====
const reviews = [
    { text: '«Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!»', author: 'Алина М.', rating: 5 },
    { text: '«Понятная структура и аккуратный код. Видно, что сайт развивается от лекции к лекции.»', author: 'Бекзат К.', rating: 4 },
    { text: '«Интерактивные блоки работают без перезагрузки страницы. Хороший учебный проект!»', author: 'Айдана Т.', rating: 5 }
];
// Отзывы учебные (вымышленные), на странице это указано в #review-role
let currentIndex = 0;
console.log(reviews[currentIndex]);

// ===== Задание 12 =====
const reviewTextEl = document.querySelector('#review-text');
const reviewAuthorEl = document.querySelector('#review-author');
const reviewStarsEl = document.querySelector('#review-stars');
const reviewCounterEl = document.querySelector('#review-counter');
const reviewAvatarEl = document.querySelector('#review-avatar');

function renderSlide() {
    const review = reviews[currentIndex];

    reviewTextEl.textContent = review.text;
    reviewAuthorEl.textContent = review.author;
    reviewStarsEl.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    reviewStarsEl.setAttribute('aria-label', 'Оценка: ' + review.rating + ' из 5');
    reviewCounterEl.textContent =
        String(currentIndex + 1).padStart(2, '0') + ' / ' + String(reviews.length).padStart(2, '0');

    // Инициалы автора для аватара: «Алина М.» -> «АМ»
    const words = review.author.split(' ');
    let initials = '';
    for (const word of words) {
        initials += word[0];
    }
    reviewAvatarEl.textContent = initials;
}

// ===== Задание 13 =====
function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length; // 0 -> 1 -> 2 -> 0
    renderSlide();
}

// ===== Задание 14 =====
function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length; // 0 -> 2 -> 1 -> 0
    renderSlide();
}

// ===== Задание 15 =====
document.querySelector('.slider-prev').addEventListener('click', prevSlide);
document.querySelector('.slider-next').addEventListener('click', nextSlide);
renderSlide(); // первый показ отзыва после инициализации


// ==================== ЛАБОРАТОРНАЯ №12 ====================
// Методы массивов и динамическое портфолио. innerHTML и rest-параметры не используются.

// ===== Задание 1 =====
const projects = [
    { id: 1, title: 'Creative Studio', description: 'Лендинг студии дизайна с крупным hero-блоком.', category: 'landing', technologies: ['HTML', 'CSS'], rating: 5, year: 2024, image: 'images/project-01.svg' },
    { id: 2, title: 'Travel Escape', description: 'Одностраничный сайт путешествий с галереей.', category: 'landing', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 4, year: 2023, image: 'images/project-02.svg' },
    { id: 3, title: 'Fitness Club', description: 'Лендинг фитнес-клуба с расписанием и тарифами.', category: 'landing', technologies: ['HTML', 'CSS'], rating: 4, year: 2025, image: 'images/project-03.svg' },
    { id: 4, title: 'Coffee Corner', description: 'Сайт кофейни с меню и формой бронирования.', category: 'landing', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 3, year: 2023, image: 'images/project-04.svg' },
    { id: 5, title: 'Tech Market', description: 'Интернет-магазин электроники с корзиной.', category: 'shop', technologies: ['HTML', 'CSS', 'JavaScript', 'React'], rating: 5, year: 2026, image: 'images/project-05.svg' },
    { id: 6, title: 'Book Haven', description: 'Магазин книг с каталогом и подборками.', category: 'shop', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 4, year: 2024, image: 'images/project-06.svg' },
    { id: 7, title: 'Sneaker Drop', description: 'Витрина кроссовок с галереей и размерами.', category: 'shop', technologies: ['HTML', 'CSS', 'React'], rating: 5, year: 2025, image: 'images/project-07.svg' },
    { id: 8, title: 'Home Decor', description: 'Магазин товаров для дома с простой навигацией.', category: 'shop', technologies: ['HTML', 'CSS'], rating: 3, year: 2023, image: 'images/project-08.svg' },
    { id: 9, title: 'Task Flow', description: 'Менеджер задач с колонками и статусами.', category: 'app', technologies: ['HTML', 'CSS', 'JavaScript', 'React'], rating: 5, year: 2026, image: 'images/project-09.svg' },
    { id: 10, title: 'Weather Now', description: 'Погодное приложение с прогнозом на неделю.', category: 'app', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 4, year: 2024, image: 'images/project-10.svg' },
    { id: 11, title: 'Budget Buddy', description: 'Учёт доходов и расходов с итоговой статистикой.', category: 'app', technologies: ['HTML', 'CSS', 'JavaScript', 'React'], rating: 4, year: 2025, image: 'images/project-11.svg' },
    { id: 12, title: 'Quiz Master', description: 'Викторина с таймером и подсчётом очков.', category: 'app', technologies: ['HTML', 'CSS', 'JavaScript'], rating: 3, year: 2023, image: 'images/project-12.svg' }
];
// React есть только в магазинах и приложениях, поэтому «Лендинги + React» даёт пустой результат.
console.log('Проектов: ' + projects.length);

// ===== Задание 2 =====
// Разметка раздела #projects добавлена в about.html: кнопки .category[data-category],
// select #tech и #sort, счётчик #count, контейнер #projects-list, #empty-state, #show-more.
const projectsListEl = document.querySelector('#projects-list');
const categoryButtons = document.querySelectorAll('.project-categories .category');
const techSelect = document.querySelector('#tech');
const sortSelect = document.querySelector('#sort');
const countEl = document.querySelector('#count');
const emptyStateEl = document.querySelector('#empty-state');
const showMoreBtn = document.querySelector('#show-more');

// ===== Задание 3 =====
// Стили в style.css: Grid для карточек, Flexbox для категорий и тегов, .active и .hidden,
// одна колонка на узком экране, тёмная тема body.dark.

// ===== Задание 4 =====
const projectTitles = projects.map(project => project.title);
console.log(projectTitles); // только строки, длина = projects.length, исходные объекты не изменены

// ===== Задание 5 =====
const foundProject = projects.find(project => project.id === 5);
const missingProject = projects.find(project => project.id === 999);
console.log(foundProject);
console.log(missingProject); // undefined
// У undefined нет свойств: missingProject.title вызвал бы TypeError, поэтому сначала проверяем результат.
if (missingProject) {
    console.log(missingProject.title);
}

// ===== Задание 6 =====
const hasReact = projects.some(project => project.technologies.includes('React'));
const hasVue = projects.some(project => project.technologies.includes('Vue'));
console.log('Есть React: ' + hasReact); // true
console.log('Есть Vue: ' + hasVue);     // false

// ===== Задание 7 =====
function createProjectCard(project) {
    const card = document.createElement('article');
    card.classList.add('project-card');

    const image = document.createElement('img');
    image.classList.add('project-card__image');
    image.src = project.image;
    image.alt = project.title;
    image.loading = 'lazy';

    const body = document.createElement('div');
    body.classList.add('project-card__body');

    const title = document.createElement('h3');
    title.textContent = project.title;

    const description = document.createElement('p');
    description.classList.add('project-card__description');
    description.textContent = project.description;

    const tags = document.createElement('div');
    tags.classList.add('project-tags');
    project.technologies.forEach(technology => {
        const tag = document.createElement('span');
        tag.classList.add('project-tag');
        tag.textContent = technology;
        tags.appendChild(tag);
    });

    const meta = document.createElement('div');
    meta.classList.add('project-card__meta');

    const rating = document.createElement('span');
    rating.classList.add('project-card__rating');
    rating.textContent = '★'.repeat(project.rating) + '☆'.repeat(5 - project.rating);
    rating.setAttribute('aria-label', 'Рейтинг: ' + project.rating + ' из 5');

    const year = document.createElement('span');
    year.textContent = String(project.year);

    meta.appendChild(rating);
    meta.appendChild(year);

    body.appendChild(title);
    body.appendChild(description);
    body.appendChild(tags);
    body.appendChild(meta);

    card.appendChild(image);
    card.appendChild(body);
    return card;
}

// ===== Задание 8 =====
function renderProjects(projects, limit = 4) {
    projectsListEl.textContent = ''; // очистка, чтобы повторный вывод не дублировал карточки
    const visibleProjects = projects.slice(0, limit);
    visibleProjects.forEach(project => {
        projectsListEl.appendChild(createProjectCard(project));
    });
}

// ===== Задание 9 =====
function filterProjects(projects, category = 'all') {
    if (category === 'all') {
        return projects;
    }
    return projects.filter(project => project.category === category);
}
// Клик по кнопке читает button.dataset.category — обработчики подключены в задании 15.

// ===== Задание 10 =====
function filterByTechnology(projects, technology = 'all') {
    if (technology === 'all') {
        return projects;
    }
    return projects.filter(project => project.technologies.includes(technology));
}

// ===== Задание 11 =====
function sortProjects(projects, sortBy = 'default') {
    const sorted = [...projects]; // копия, sort() не должен менять исходный массив
    if (sortBy === 'title-asc') {
        sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'title-desc') {
        sorted.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === 'rating') {
        sorted.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'year') {
        sorted.sort((a, b) => b.year - a.year);
    }
    return sorted;
}

// ===== Задание 12 =====
function updateCounter(count) {
    const shown = Math.min(count, limit);
    countEl.textContent = 'Найдено: ' + count + ' из ' + projects.length + ' · Показано: ' + shown;
}

// ===== Задание 13 =====
let limit = 4;
function showMore() {
    limit += 4;
    updateProjects();
}

// ===== Задание 14 =====
function updateEmptyState(projects) {
    emptyStateEl.classList.toggle('hidden', projects.length > 0);
    showMoreBtn.classList.toggle('hidden', limit >= projects.length); // в том числе при нуле
}

// ===== Задание 15 =====
let category = 'all';
let query = ''; // лаба 13: текст поиска
let technology = 'all';
let sortBy = 'default';

// ===== Лаба 13, задания 3–4: поиск по title, description и technologies =====
function searchProjects(projects, query = '') {
    query = query.trim().toLowerCase();
    return projects.filter(project =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some(tech => tech.toLowerCase().includes(query))
    );
}
// filter() возвращает новый массив, исходный projects не меняется; пустой запрос находит всё.

function updateProjects() {
    let result = searchProjects(projects, query);
    result = filterProjects(result, category);
    result = filterByTechnology(result, technology);
    result = sortProjects(result, sortBy);
    renderProjects(result, limit);
    updateCounter(result.length);
    updateEmptyState(result);
}

// Все обработчики вызывают одну функцию updateProjects(); при смене фильтров limit сбрасывается
categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        category = button.dataset.category;
        limit = 4;
        categoryButtons.forEach(other => other.classList.remove('active'));
        button.classList.add('active');
        updateProjects();
    });
});

techSelect.addEventListener('change', () => {
    technology = techSelect.value;
    limit = 4;
    updateProjects();
});

sortSelect.addEventListener('change', () => {
    sortBy = sortSelect.value;
    limit = 4;
    updateProjects();
});

showMoreBtn.addEventListener('click', showMore);

// ===== Лаба 13, задания 2 и 5: поле поиска и единое обновление =====
const searchInput = document.querySelector('#project-search');
const searchClearBtn = document.querySelector('#search-clear');

searchInput.addEventListener('input', () => {
    query = searchInput.value;
    limit = 4;
    updateProjects();
});

searchClearBtn.addEventListener('click', () => {
    searchInput.value = '';
    query = '';
    limit = 4;
    updateProjects(); // обновляем вручную: событие input при программной очистке не срабатывает
    searchInput.focus();
});

updateProjects(); // начальный вызов после подключения событий



// ==================== ЛАБОРАТОРНАЯ №13 ====================
// Форма обратной связи, RegExp, валидация, маска телефона. Без таймеров, Storage, fetch и innerHTML.

// ===== Задание 6: элементы формы =====
const contactForm = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const phoneInput = document.querySelector('#phone');
const serviceSelect = document.querySelector('#service');
const messageInput = document.querySelector('#message');
const agreementInput = document.querySelector('#agreement');

const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const phoneError = document.querySelector('#phone-error');
const serviceError = document.querySelector('#service-error');
const messageError = document.querySelector('#message-error');
const agreementError = document.querySelector('#agreement-error');

const messageCounterEl = document.querySelector('#message-counter');
const formStatusEl = document.querySelector('#form-status');

// ===== Регулярные выражения (из теории) =====
const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u; // буквы любого алфавита, между словами пробел или дефис
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;   // учебный формат, существование адреса не проверяется
const phoneRe = /^\+996\d{9}$/;                  // +996 и ровно девять цифр
// Флаг g не используем: с ним test() меняет lastIndex и повторные проверки дают разный результат.

// ===== Показ результата проверки =====
function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle('invalid', message !== '');
    input.classList.toggle('valid', message === '');
    input.setAttribute('aria-invalid', String(message !== ''));
    return message === '';
}

// ===== Задание 8: имя =====
function validateName() {
    const value = nameInput.value.trim();
    let message = '';
    if (value === '') {
        message = 'Введите имя';
    } else if (value.length < 2 || value.length > 50) {
        message = 'Имя должно содержать от 2 до 50 символов';
    } else if (!nameRe.test(value)) {
        message = 'Имя может содержать только буквы, пробел или дефис';
    }
    return showResult(nameInput, nameError, message);
}

// ===== Задание 9: email =====
function validateEmail() {
    const value = emailInput.value.trim();
    let message = '';
    if (value === '') {
        message = 'Введите email';
    } else if (!emailRe.test(value)) {
        message = 'Введите корректный email, например student@example.com';
    }
    return showResult(emailInput, emailError, message);
}

// ===== Задание 10: телефон =====
function validatePhone() {
    const phone = phoneInput.value.trim().replace(/[\s()-]/g, '');
    let message = '';
    if (phone === '') {
        message = 'Введите номер телефона';
    } else if (!phoneRe.test(phone)) {
        message = 'Введите номер в формате +996 (700) 123-456';
    }
    return showResult(phoneInput, phoneError, message);
}

// ===== Задание 11: маска телефона =====
function formatPhone(value) {
    let digits = value.replace(/\D/g, '');

    // Код страны отбрасываем: при префиксе +996 или при вставке полного номера (больше 9 цифр)
    if (value.trim().startsWith('+996') || (digits.length > 9 && digits.startsWith('996'))) {
        digits = digits.slice(3);
    }
    // Номер в виде 0700123456: ведущий ноль не нужен
    if (digits.length === 10 && digits.startsWith('0')) {
        digits = digits.slice(1);
    }
    digits = digits.slice(0, 9); // национальная часть — максимум девять цифр

    let result = digits ? `+996 (${digits.slice(0, 3)}` : '';
    if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
    if (digits.length > 6) result += `-${digits.slice(6, 9)}`;
    return result;
}
// Backspace на разделителе работает, потому что строка пересобирается из цифр:
// лишний разделитель в конце просто не попадает в результат. Пустое поле остаётся пустым.

phoneInput.addEventListener('input', () => {
    phoneInput.value = formatPhone(phoneInput.value);
});

// ===== Задание 12: услуга, сообщение, согласие =====
function validateService() {
    const message = serviceSelect.value === '' ? 'Выберите услугу' : '';
    return showResult(serviceSelect, serviceError, message);
}

function validateMessage() {
    const length = messageInput.value.trim().length;
    let message = '';
    if (length < 10 || length > 500) {
        message = 'Сообщение должно содержать от 10 до 500 символов';
    }
    return showResult(messageInput, messageError, message);
}

function validateAgreement() {
    const message = agreementInput.checked ? '' : 'Необходимо согласие на обработку данных';
    return showResult(agreementInput, agreementError, message);
}

function updateMessageCounter() {
    messageCounterEl.textContent = messageInput.value.length + ' / 500';
}
messageInput.addEventListener('input', updateMessageCounter);

// Живая проверка: поле, где уже показана ошибка, перепроверяется при каждом изменении
const formFields = [
    [nameInput, validateName],
    [emailInput, validateEmail],
    [phoneInput, validatePhone],
    [serviceSelect, validateService],
    [messageInput, validateMessage],
    [agreementInput, validateAgreement]
];
for (const [field, validate] of formFields) {
    const eventName = (field === serviceSelect || field === agreementInput) ? 'change' : 'input';
    field.addEventListener(eventName, () => {
        if (field.classList.contains('invalid')) {
            validate();
        }
    });
}

// Очистка стилей и ошибок после успешной отправки
function clearFormState() {
    const pairs = [
        [nameInput, nameError], [emailInput, emailError], [phoneInput, phoneError],
        [serviceSelect, serviceError], [messageInput, messageError], [agreementInput, agreementError]
    ];
    for (const [field, error] of pairs) {
        field.classList.remove('invalid', 'valid');
        field.removeAttribute('aria-invalid');
        error.textContent = '';
    }
    updateMessageCounter();
}

// ===== Задания 7 и 13: один обработчик submit =====
contactForm.addEventListener('submit', event => {
    event.preventDefault();
    formStatusEl.textContent = '';

    // Все шесть проверок вызываются отдельно, чтобы все ошибки показались одновременно
    const a = validateName(), b = validateEmail();
    const c = validatePhone(), e = validateService();
    const f = validateMessage(), g = validateAgreement();
    if (!(a && b && c && e && f && g)) {
        const firstInvalid = contactForm.querySelector('.invalid');
        if (firstInvalid) firstInvalid.focus();
        return; // форму не очищаем
    }

    const data = Object.fromEntries(new FormData(contactForm));
    console.log(data); // ключи совпадают с name полей; отмеченный checkbox даёт "on"

    const serviceLabel = serviceSelect.selectedOptions[0].textContent;
    contactForm.reset();
    clearFormState();
    formStatusEl.textContent = `Спасибо, ${data.name}! Заявка на услугу «${serviceLabel}» принята (учебная имитация, без сервера).`;
});

// ===== Задание 14: «Заказать» выбирает услугу в форме =====
// Делегирование: один обработчик на контейнер, карточки пересоздаются через renderServices
document.querySelector('#services-list').addEventListener('click', event => {
    const button = event.target.closest('.order-btn');
    if (!button) return;

    serviceSelect.value = button.dataset.service; // совпадает с option.value
    if (serviceSelect.classList.contains('invalid')) {
        validateService();
    }
    contactForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    nameInput.focus({ preventScroll: true }); // чтобы фокус не прерывал плавную прокрутку
});
