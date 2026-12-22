// =========================================
// МЕНЮ
// =========================================

const burger = document.querySelector(".burger");
const navigation = document.querySelector(".navigation");

const navLinks = document.querySelectorAll(".navigation a");


// Функция закрытия меню

function closeMenu() {

    burger.classList.remove("active");

    navigation.classList.remove("active");

    burger.setAttribute("aria-expanded", "false");

    burger.setAttribute("aria-label", "Открыть меню");

}


// Открытие и закрытие меню

burger.addEventListener("click", function () {

    burger.classList.toggle("active");

    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");

    burger.setAttribute("aria-expanded", String(isOpen));

    burger.setAttribute(
        "aria-label",
        isOpen ? "Закрыть меню" : "Открыть меню"
    );

});


// Закрытие меню при выборе раздела

navLinks.forEach(function (link) {

    link.addEventListener("click", closeMenu);

});


// Закрытие при нажатии за пределами меню

document.addEventListener("click", function (event) {

    if (
        !navigation.contains(event.target) &&
        !burger.contains(event.target)
    ) {
        closeMenu();
    }

});


// Закрытие меню при переходе на компьютерную версию

const desktop = window.matchMedia("(min-width: 1100px)");

desktop.addEventListener("change", function () {

    closeMenu();

});


// Закрытие меню клавишей Escape

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        navigation.classList.contains("active")
    ) {

        closeMenu();

        burger.focus();

    }

});


// =========================================
// МОДАЛЬНОЕ ОКНО
// =========================================

const modal = document.querySelector(".modal");

const modalTitle = document.querySelector("#modal-title");

const modalDescription = document.querySelector(
    "#modal-description"
);

const modalClose = document.querySelector(".modal-close");

const modalButton = document.querySelector(".modal-button");


// Функция открытия модального окна

function openModal(title, description, showButton = true) {

    modalTitle.textContent = title;

    modalDescription.textContent = description;

    modalButton.hidden = !showButton;

    modal.showModal();

}


// Закрытие по кнопке

modalClose.addEventListener("click", function () {

    modal.close();

});


// Закрытие при переходе к скачиванию

modalButton.addEventListener("click", function () {

    modal.close();

});


// Закрытие при нажатии за пределами окна

modal.addEventListener("click", function (event) {

    const rect = modal.getBoundingClientRect();

    if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
    ) {

        modal.close();

    }

});


// =========================================
// КАРТОЧКИ ТРЕНИРОВОК
// =========================================

const trainingCards = document.querySelectorAll(
    ".training-card"
);


// Информация о тренировках

const trainingData = {

    strength: {

        title: "Силовые тренировки",

        description:
            "Продолжительность — 35 минут. " +
            "Для выполнения понадобятся гантели. " +
            "Программа включает приседания, тягу и жим. " +
            "Записывай вес и количество повторений."

    },

    boxing: {

        title: "Бокс",

        description:
            "Продолжительность — 20 минут. " +
            "Дополнительное оборудование не требуется. " +
            "В программу входят перемещения, комбинации " +
            "ударов и бой с тенью."

    },

    stretch: {

        title: "Растяжка",

        description:
            "Продолжительность — 15 минут. " +
            "Для занятия понадобится коврик. " +
            "Программа включает упражнения для ног, " +
            "спины и плеч."

    }

};


// Обработка нажатий на карточки

trainingCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const trainingType = card.dataset.training;

        const training = trainingData[trainingType];

        if (training) {

            openModal(
                training.title,
                training.description
            );

        }

    });

});


// =========================================
// ЧАСТЫЕ ВОПРОСЫ
// =========================================

const faqItems = document.querySelectorAll(".faq-item");


// Одновременно открывается только один вопрос

faqItems.forEach(function (item) {

    item.addEventListener("toggle", function () {

        if (item.open) {

            faqItems.forEach(function (otherItem) {

                if (otherItem !== item) {

                    otherItem.open = false;

                }

            });

        }

    });

});


// =========================================
// СКАЧИВАНИЕ ПРИЛОЖЕНИЯ
// =========================================

const storeButtons = document.querySelectorAll(
    ".store-button"
);


// Здесь можно указать ссылки на настоящее приложение

const storeLinks = {

    ios: "",

    android: ""

};


storeButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const platform = button.dataset.store;

        const link = storeLinks[platform];

        if (link) {

            window.open(link, "_blank", "noopener,noreferrer");

        } else {

            const storeName = platform === "ios"
                ? "App Store"
                : "Google Play";

            openModal(
                storeName,
                "Приложение пока не опубликовано. " +
                "Ссылка на скачивание появится после релиза.",
                false
            );

        }

    });

});


// =========================================
// ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ
// =========================================

const privacyButton = document.querySelector(
    ".privacy-button"
);


privacyButton.addEventListener("click", function () {

    openModal(

        "Политика конфиденциальности",

        "Демонстрационная версия сайта не собирает " +
        "персональные данные пользователей. " +
        "Изображения и шрифты загружаются локально. " +
        "Сторонние системы аналитики не используются.",

        false

    );

});

// Анимация показателей пульса

const pulseValue = document.querySelector("#pulse-value");
const pulseCard = document.querySelector(".pulse-card");

let pulse = 148;

function updatePulse() {

    // Случайное изменение пульса от -2 до +2

    const change = Math.floor(Math.random() * 5) - 2;

    pulse += change;

    // Ограничение значений пульса

    pulse = Math.max(145, Math.min(152, pulse));

    // Обновление числа

    pulseValue.textContent = pulse;

    // Синхронизация скорости анимации с пульсом

    const beatDuration = 60000 / pulse;

    pulseCard.style.setProperty(
        "--beat",
        `${beatDuration}ms`
    );

}

// Обновление каждые 2 секунды

if (!window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches) {

    setInterval(updatePulse, 2000);

}