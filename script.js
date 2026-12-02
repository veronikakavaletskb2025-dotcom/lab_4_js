/* =========================================
   Лабораторна робота №4 — JavaScript
   ========================================= */

// Номер варіанта = порядковий номер у журналі групи
const VARIANT = 12;

/* ---------- 1. Системна інформація в localStorage ---------- */
function saveSystemInfo() {
    const info = {
        "Браузер (userAgent)": navigator.userAgent,
        "Платформа (ОС)": navigator.platform,
        "Мова": navigator.language,
        "Cookies увімкнені": navigator.cookieEnabled ? "так" : "ні",
        "Роздільна здатність екрана": `${screen.width}×${screen.height}`,
        "Ядер процесора": navigator.hardwareConcurrency ?? "невідомо",
        "Онлайн": navigator.onLine ? "так" : "ні",
    };

    // localStorage зберігає лише рядки, тому перетворюємо об'єкт на JSON
    localStorage.setItem("systemInfo", JSON.stringify(info));
}

function showSystemInfo() {
    const list = document.getElementById("system-info");
    const info = JSON.parse(localStorage.getItem("systemInfo") || "{}");

    list.innerHTML = "";
    for (const [key, value] of Object.entries(info)) {
        const li = document.createElement("li");
        li.innerHTML = `<b>${key}:</b> `;
        li.append(String(value)); // текст додаємо безпечно, без innerHTML
        list.appendChild(li);
    }
}

/* ---------- 2. Відгуки із сервера (Fetch API) ---------- */
async function loadReviews() {
    const status = document.getElementById("reviews-status");
    const container = document.getElementById("reviews-list");

    try {
        const response = await fetch(
            `https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`
        );
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const comments = await response.json();

        status.remove();
        // показуємо коментарі в порядку їх отримання
        comments.forEach((comment) => {
            const card = document.createElement("article");
            card.className = "review";

            const name = document.createElement("h4");
            name.textContent = comment.name;

            const email = document.createElement("span");
            email.className = "review-email";
            email.textContent = comment.email;

            const body = document.createElement("p");
            body.textContent = comment.body;

            card.append(name, email, body);
            container.appendChild(card);
        });
    } catch (error) {
        console.error("Помилка завантаження відгуків:", error);
        status.textContent = "Не вдалося завантажити відгуки. Спробуйте пізніше.";
    }
}

/* ---------- 3. Модальне вікно через 1 хвилину ---------- */
function setupModal() {
    const modal = document.getElementById("modal");
    const closeBtn = document.getElementById("modal-close");

    const open = () => (modal.hidden = false);
    const close = () => (modal.hidden = true);

    setTimeout(open, 60 * 1000); // 60 000 мс = 1 хвилина

    closeBtn.addEventListener("click", close);
    // закриття кліком по затемненому фону
    modal.addEventListener("click", (event) => {
        if (event.target === modal) close();
    });
    // закриття клавішею Escape
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") close();
    });
}

/* ---------- 4. Денна / нічна тема ---------- */
function applyTheme(theme) {
    const toggle = document.getElementById("theme-toggle");
    document.body.classList.toggle("dark", theme === "dark");
    toggle.textContent = theme === "dark" ? "☀️ Денна тема" : "🌙 Нічна тема";
}

function setupTheme() {
    const hours = new Date().getHours();
    // денна тема з 07:00 до 21:00, нічна — в усі інші години
    let theme = hours >= 7 && hours < 21 ? "light" : "dark";
    applyTheme(theme);

    document.getElementById("theme-toggle").addEventListener("click", () => {
        theme = theme === "dark" ? "light" : "dark";
        applyTheme(theme);
    });
}

/* ---------- Запуск ---------- */
saveSystemInfo();
showSystemInfo();
loadReviews();
setupModal();
setupTheme();
