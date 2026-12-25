// Находим форму и её поля
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");

// Создаём место для сообщений пользователю
const formMessage = document.createElement("p");
formMessage.className = "form-message";
formMessage.setAttribute("role", "status");
form.appendChild(formMessage);

// Проверка и отправка формы
form.addEventListener("submit", function (event) {
    // Не даём странице перезагрузиться
    event.preventDefault();

    // Получаем введённые данные
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();

    // Проверяем имя
    if (name.length < 2) {
        showMessage("Введите имя длиной хотя бы 2 символа.", "error");
        return;
    }

    // Проверяем email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showMessage("Введите корректный email.", "error");
        return;
    }

    // Получаем ранее сохранённые заявки
    let requests = [];

    try {
        requests = JSON.parse(
            localStorage.getItem("autoServiceRequests") || "[]"
        );

        if (!Array.isArray(requests)) {
            requests = [];
        }
    } catch {
        requests = [];
    }

    // Создаём новую заявку
    const newRequest = {
        name: name,
        email: email,
        date: new Date().toLocaleString("ru-RU")
    };

    // Добавляем её в список
    requests.push(newRequest);

    // Сохраняем список в браузере
    try {
        localStorage.setItem(
            "autoServiceRequests",
            JSON.stringify(requests)
        );
    } catch {
        showMessage("Не удалось сохранить заявку в браузере.", "error");
        return;
    }

    // Показываем результат
    showMessage("Заявка успешно отправлена!", "success");

    // Очищаем поля формы
    form.reset();
});

// Функция отображения сообщений
function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = "form-message " + type;
}
// Работа мобильного меню
const menuToggle = document.querySelector("#menu-toggle");
const nav = document.querySelector("#site-nav");

// Открытие и закрытие меню
menuToggle.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Закрыть меню" : "Открыть меню"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Закрываем меню после выбора раздела
nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        nav.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Открыть меню");
    });
});
// Переключение светлой и тёмной темы
const themeToggle = document.querySelector("#theme-toggle");

// Загружаем сохранённую тему
const savedTheme = localStorage.getItem("autoServiceTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
}

// Обновляем значок кнопки
function updateThemeButton() {
    const isDark = document.body.classList.contains("dark-theme");

    themeToggle.textContent = isDark ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Включить светлую тему" : "Включить тёмную тему"
    );
}

// Переключаем тему при нажатии
themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");

    const isDark = document.body.classList.contains("dark-theme");

    localStorage.setItem(
        "autoServiceTheme",
        isDark ? "dark" : "light"
    );

    updateThemeButton();
});

// Устанавливаем правильный значок при загрузке
updateThemeButton();