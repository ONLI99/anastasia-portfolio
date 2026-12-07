
// ==========================================
// НАСТРОЙКИ
// ==========================================

// Замени на настоящий Telegram-ник Анастасии без символа @.
// Контакты Анастасии
const telegramUser = "mirosh_nastia";

const maxUserUrl = "https://max.ru/u/f9LHodD0cOK9ySWEzbw6f7ntsMP49KdvTwwI87-IVQdYy9nYBE6owXK4jyI";

// ==========================================
// КАТЕГОРИИ ПОРТФОЛИО
// ==========================================

const categories = {
    pencil: {
        title: "Портреты карандашом",
        desc: "Графические портреты с вниманием к деталям, свету, теням и характеру человека. Каждая работа создаётся по вашей фотографии.",
        price: "Стоимость уточняется",
        photos: [
            "img/pencil-1.jpg",
            "img/pencil-2.jpg",
            "img/pencil-3.jpg"
        ]
    },

    acrylic: {
        title: "Портреты акрилом",
        desc: "Живописные портреты с выразительными цветами, фактурой и индивидуальным настроением. Работа создаётся по вашей фотографии.",
        price: "Стоимость уточняется",
        photos: [
            "img/acrylic-1.jpg",
            "img/acrylic-2.jpg"
        ]
    },

    digital: {
        title: "Цифровые портреты",
        desc: "Цифровые рисунки по фотографии. Современная техника, свобода в выборе стиля и возможность получить готовую иллюстрацию в электронном формате.",
        price: "Стоимость уточняется",
        photos: [
            "img/digital-1.jpg",
            "img/digital-2.jpg",
            "img/digital-3.jpg",
            "img/digital-4.jpg"
        ]
    },

    stickers: {
        title: "Объёмные 3D-стикеры",
        desc: "Стикеры ручной работы с гладким глянцевым покрытием из эпоксидной смолы. Можно выбрать готовый вариант или обсудить индивидуальный дизайн для ваших вещей.",
        price: "От 350 ₽ / шт. • Набор 3 шт. — 900 ₽",
        photos: [
            "img/sticker-1.jpg"
        ]
    }
};

// ==========================================
// ЭЛЕМЕНТЫ СТРАНИЦЫ
// ==========================================

const drawer = document.getElementById("detailsDrawer");
const drawerTitle = document.getElementById("drawerTitle");
const drawerDesc = document.getElementById("drawerDesc");
const drawerPrice = document.getElementById("drawerPrice");
const drawerGallery = document.getElementById("drawerGallery");
const closeDrawerBtn = document.getElementById("closeDrawerBtn");
const drawerOrderBtn = document.getElementById("drawerOrderBtn");
// Создаём дополнительную кнопку MAX
let drawerMaxBtn = null;

if (drawerOrderBtn) {
    drawerMaxBtn = drawerOrderBtn.cloneNode(false);

    drawerMaxBtn.removeAttribute("id");
    drawerMaxBtn.href = maxUserUrl;
    drawerMaxBtn.textContent = "Заказать в MAX →";
    drawerMaxBtn.setAttribute("aria-label", "Заказать через MAX");

    drawerMaxBtn.target = "_blank";
    drawerMaxBtn.rel = "noopener noreferrer";

    drawerOrderBtn.insertAdjacentElement("afterend", drawerMaxBtn);
}

// ==========================================
// ОТКРЫТИЕ И ЗАКРЫТИЕ КАТЕГОРИИ
// ==========================================

function openCategory(key) {
    const category = categories[key];

    if (!category || !drawer || !drawerGallery) return;

    drawerTitle.textContent = category.title;
    drawerDesc.textContent = category.desc;
    drawerPrice.textContent = category.price;

    // Формируем ссылку для заказа в Telegram
 // Формируем ссылки для заказа
const message = `Здравствуйте! Меня интересует заказ: ${category.title}`;

if (drawerOrderBtn) {
    drawerOrderBtn.href =
        `https://t.me/${telegramUser}?text=${encodeURIComponent(message)}`;
}

if (drawerMaxBtn) {
    drawerMaxBtn.href = maxUserUrl;
}

    // Очищаем старую галерею
    drawerGallery.replaceChildren();

    // Добавляем фотографии выбранной категории
    category.photos.forEach((photo, index) => {
        const image = document.createElement("img");

        image.src = photo;
        image.alt = `${category.title} — пример работы ${index + 1}`;
        image.loading = "lazy";

        image.onerror = () => image.remove();

        drawerGallery.appendChild(image);
    });

    // Открываем панель
    drawer.classList.add("active");
    drawer.setAttribute("aria-hidden", "false");

    // Плавно прокручиваем страницу к панели
    requestAnimationFrame(() => {
        drawer.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    });
}

function closeDrawer() {
    if (!drawer) return;

    drawer.classList.remove("active");
    drawer.setAttribute("aria-hidden", "true");
}

// ==========================================
// КАРТОЧКИ ПОРТФОЛИО
// ==========================================

document.querySelectorAll(".work-card[data-category]").forEach(card => {
    const category = card.dataset.category;

    // Открытие по клику
    card.addEventListener("click", () => {
        openCategory(category);
    });

    // Открытие клавишами Enter и Space
    card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openCategory(category);
        }
    });
});

// Кнопка закрытия панели
if (closeDrawerBtn) {
    closeDrawerBtn.addEventListener("click", closeDrawer);
}

// Закрытие клавишей Escape
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeDrawer();
    }
});

// ==========================================
// ПЕРЕКЛЮЧЕНИЕ СВЕТЛОЙ И ТЁМНОЙ ТЕМЫ
// ==========================================

const themeToggle = document.getElementById("themeToggle");

function setTheme(isDark) {
    document.body.classList.toggle("dark-theme", isDark);

    if (themeToggle) {
        themeToggle.textContent = isDark ? "☀" : "☾";

        themeToggle.setAttribute(
            "aria-label",
            isDark
                ? "Включить светлую тему"
                : "Включить тёмную тему"
        );
    }

    try {
        localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (error) {
        // Сайт продолжит работать, даже если localStorage недоступен.
    }
}

// Загружаем сохранённую тему
let savedTheme = "light";

try {
    savedTheme = localStorage.getItem("theme") || "light";
} catch (error) {
    savedTheme = "light";
}

// Применяем тему при загрузке страницы
setTheme(savedTheme === "dark");

// Обработчик переключателя
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isDark = document.body.classList.contains("dark-theme");

        setTheme(!isDark);
    });
}

// ==========================================
// ФОНОВАЯ ФОТОГРАФИЯ HERO
// ==========================================

const heroPhotoSlot = document.getElementById("heroPhotoSlot");
const heroBgImage = heroPhotoSlot?.querySelector(".hero-bg-image");

if (heroBgImage && heroPhotoSlot) {

    // Фотография успешно загрузилась
    heroBgImage.addEventListener("load", () => {
        heroPhotoSlot.classList.add("loaded");
    });

    // Фотография отсутствует
    heroBgImage.addEventListener("error", () => {
        heroPhotoSlot.classList.remove("loaded");
        heroPhotoSlot.classList.add("image-missing");
    });

    // Проверяем состояние, если изображение загрузилось до выполнения скрипта
    if (heroBgImage.complete && heroBgImage.naturalWidth > 0) {
        heroPhotoSlot.classList.add("loaded");
    } else if (heroBgImage.complete) {
        heroPhotoSlot.classList.add("image-missing");
    }
}
