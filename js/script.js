// =============================
// МОБИЛЬНОЕ МЕНЮ
// =============================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function() {

    navigation.classList.toggle("open");

    menuToggle.classList.toggle("open");

});

// Закрытие меню после нажатия на ссылку

const navigationLinks = document.querySelectorAll(".nav-link");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navigation.classList.remove("open");

        menuToggle.classList.remove("open");

    });

});

// =============================
// АКТИВНЫЙ ПУНКТ МЕНЮ
// =============================

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navigationLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});

console.log("PAW & STYLE: шапка сайта загружена!");

// =================================
// ИНТЕРАКТИВНОЕ СРАВНЕНИЕ ДО / ПОСЛЕ
// =================================

const comparisonSlider = document.getElementById("comparisonSlider");
const comparison = document.getElementById("comparison");

function updateComparison() {

    const position = comparisonSlider.value;

    comparison.style.setProperty("--position", position + "%");

}

comparisonSlider.addEventListener("input", updateComparison);

// Начальное положение ползунка

updateComparison();

console.log("Сравнение ДО / ПОСЛЕ работает!");


/* ============================= */
/* ИНТЕРАКТИВНЫЕ КАРТОЧКИ УСЛУГ */
/* ============================= */

const serviceDetails = {
    grooming: {
        category: "КРАСОТА И СТИЛЬ",
        title: "Комплексный груминг",
        image: "images/dog.jpg",
        description: "Полноценный уход за питомцем, который помогает поддерживать красоту шерсти, опрятный внешний вид и комфорт.",
        steps: [
            "Осмотр шерсти и кожи питомца.",
            "Расчёсывание и подготовка шерсти.",
            "Купание с подходящим шампунем.",
            "Сушка и укладка шерсти.",
            "Стрижка с учётом породы и пожеланий владельца."
        ],
        products: [
            "Профессиональный шампунь по типу шерсти.",
            "Кондиционер или бальзам для ухода.",
            "Спрей для облегчения расчёсывания.",
            "Профессиональные инструменты для стрижки."
        ],
        duration: "2–3 часа",
        price: "От 2 000 ₽"
    },

    washing: {
        category: "НЕЖНЫЙ УХОД",
        title: "Мытьё и вычёсывание",
        image: "images/labr.jpg",
        description: "Бережное очищение шерсти, удаление загрязнений и свободного подшёрстка с использованием подходящих средств.",
        steps: [
            "Осмотр состояния шерсти.",
            "Аккуратное расчёсывание.",
            "Мытьё профессиональным шампунем.",
            "Нанесение кондиционера.",
            "Бережная сушка и финальное расчёсывание."
        ],
        products: [
            "Шампунь с учётом типа кожи и шерсти.",
            "Увлажняющий кондиционер.",
            "Средство для распутывания колтунов при необходимости.",
            "Полотенца и профессиональный фен."
        ],
        duration: "1–2 часа",
        price: "От 1 200 ₽"
    },

    hygiene: {
        category: "ЗДОРОВЬЕ И КОМФОРТ",
        title: "Гигиенический уход",
        image: "images/korgi.jpg",
        description: "Комплекс небольших, но важных процедур, которые помогают поддерживать чистоту и ухоженный вид питомца.",
        steps: [
            "Осмотр лап, когтей и ушей.",
            "Подстригание когтей при необходимости.",
            "Аккуратная обработка шерсти между подушечками лап.",
            "Гигиеническая обработка наружной части ушей.",
            "Финальная проверка и рекомендации по уходу."
        ],
        products: [
            "Специальные когтерезы и пилочки.",
            "Средство для ухода за ушами животных.",
            "Инструменты для обработки лап.",
            "Средства для деликатного очищения."
        ],
        duration: "30–60 минут",
        price: "От 800 ₽"
    }
};

function openService(serviceName) {
    const service = serviceDetails[serviceName];
    const modal = document.getElementById("serviceModal");

    if (!service || !modal) return;

    document.getElementById("modalCategory").textContent = service.category;
    document.getElementById("modalTitle").textContent = service.title;
    document.getElementById("modalDescription").textContent = service.description;
    document.getElementById("modalImage").src = service.image;
    document.getElementById("modalImage").alt = service.title;
    document.getElementById("modalDuration").textContent = service.duration;
    document.getElementById("modalPrice").textContent = service.price;

    document.getElementById("modalSteps").innerHTML =
        service.steps.map(step => `<li>${step}</li>`).join("");

    document.getElementById("modalProducts").innerHTML =
        service.products.map(product => `<li>${product}</li>`).join("");

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeService() {
    const modal = document.getElementById("serviceModal");

    if (!modal) return;

    modal.classList.remove("active");
    document.body.style.overflow = "";
}

// Закрытие окна клавишей Escape
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeService();
    }
});


/* ============================= */
/* ФИЛЬТРЫ ГАЛЕРЕИ */
/* ============================= */

const galleryFilters = document.querySelectorAll(".gallery-filter");
const galleryItems = document.querySelectorAll(".gallery-item");

galleryFilters.forEach(function(button) {
    button.addEventListener("click", function() {

        galleryFilters.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        galleryItems.forEach(function(item) {
            const category = item.dataset.category;

            if (filter === "all" || category === filter) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }
        });

    });
});


/* ============================= */
/* УВЕЛИЧЕНИЕ ФОТОГРАФИЙ */
/* ============================= */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");

const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentGalleryIndex = 0;
let visibleGalleryItems = [];

function updateVisibleGallery() {
    visibleGalleryItems = Array.from(galleryItems).filter(function(item) {
        return !item.classList.contains("hidden");
    });
}

function showGalleryImage(index) {
    updateVisibleGallery();

    if (visibleGalleryItems.length === 0) return;

    currentGalleryIndex =
        (index + visibleGalleryItems.length) % visibleGalleryItems.length;

    const item = visibleGalleryItems[currentGalleryIndex];

    const image = item.querySelector("img");
    const title = item.querySelector("h3");

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = title
        ? title.textContent
        : image.alt;
}

function openGalleryImage(item) {
    updateVisibleGallery();

    currentGalleryIndex = visibleGalleryItems.indexOf(item);

    showGalleryImage(currentGalleryIndex);

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

galleryItems.forEach(function(item) {
    item.addEventListener("click", function() {
        openGalleryImage(item);
    });
});

function closeGalleryImage() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

lightboxClose.addEventListener("click", closeGalleryImage);

lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
        closeGalleryImage();
    }
});

lightboxPrev.addEventListener("click", function() {
    showGalleryImage(currentGalleryIndex - 1);
});

lightboxNext.addEventListener("click", function() {
    showGalleryImage(currentGalleryIndex + 1);
});

/* Управление стрелками клавиатуры */

document.addEventListener("keydown", function(event) {

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeGalleryImage();
    }

    if (event.key === "ArrowRight") {
        showGalleryImage(currentGalleryIndex + 1);
    }

    if (event.key === "ArrowLeft") {
        showGalleryImage(currentGalleryIndex - 1);
    }

});


/* ============================= */
/* АНИМИРОВАННЫЕ СЧЁТЧИКИ */
/* ============================= */

const counters = document.querySelectorAll(".counter");

let countersStarted = false;

function startCounters() {

    if (countersStarted) return;

    countersStarted = true;

    counters.forEach(function(counter) {

        const target = Number(counter.dataset.target);
        const duration = 1800;
        const startTime = performance.now();

        function updateCounter(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const easedProgress = 1 - Math.pow(1 - progress, 3);

            const currentNumber = Math.floor(
                easedProgress * target
            );

            counter.textContent = currentNumber;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        }

        requestAnimationFrame(updateCounter);

    });
}

const numbersSection = document.querySelector(".numbers-section");

if (numbersSection) {

    const counterObserver = new IntersectionObserver(function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                startCounters();
                counterObserver.disconnect();
            }

        });

    }, {
        threshold: 0.4
    });

    counterObserver.observe(numbersSection);

}

/* =========================
   REVIEWS SLIDER
========================= */

const reviewsTrack = document.getElementById("reviewsTrack");
const reviewCards = document.querySelectorAll(".review-card");
const reviewPrev = document.getElementById("reviewPrev");
const reviewNext = document.getElementById("reviewNext");
const reviewDots = document.querySelectorAll(".review-dot");

let currentReview = 0;

function showReview(index) {

    currentReview = (index + reviewCards.length) % reviewCards.length;

    reviewsTrack.style.transform = `translateX(-${currentReview * 100}%)`;

    reviewDots.forEach(function(dot, i) {
        dot.classList.toggle("active", i === currentReview);
    });

}

reviewNext.addEventListener("click", function() {
    showReview(currentReview + 1);
});

reviewPrev.addEventListener("click", function() {
    showReview(currentReview - 1);
});

reviewDots.forEach(function(dot, index) {
    dot.addEventListener("click", function() {
        showReview(index);
    });
});

/* =========================
   BOOKING FORM
========================= */

const bookingForm = document.getElementById("bookingForm");
const formSuccess = document.getElementById("formSuccess");
const newBooking = document.getElementById("newBooking");
const bookingDate = document.getElementById("bookingDate");

// Запрещаем выбирать прошедшие даты
if (bookingDate) {
    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    bookingDate.min = localDate;
}

// Отправка формы
bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
    }

    bookingForm.style.display = "none";
    formSuccess.classList.add("active");
});

// Новая заявка
newBooking.addEventListener("click", function() {
    bookingForm.reset();
    bookingForm.style.display = "grid";
    formSuccess.classList.remove("active");
});

/* =========================
   BACK TO TOP BUTTON
========================= */

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    backToTop.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/* =========================
   SCROLL REVEAL ANIMATIONS
========================= */

// Находим элементы, которые должны появляться

const revealElements = document.querySelectorAll(
    ".section-heading, " +
    ".about-visual, .about-content, " +
    ".service-card, " +
    ".gallery-item, " +
    ".advantage-card, " +
    ".number-item, " +
    ".review-card, " +
    ".booking-info, .booking-form-wrapper, " +
    ".transformation-note"
);

// Добавляем класс анимации

revealElements.forEach(function(element, index) {

    element.classList.add("reveal");

    // Небольшая задержка для карточек
    if (element.classList.contains("service-card") ||
        element.classList.contains("gallery-item") ||
        element.classList.contains("advantage-card")) {

        element.style.transitionDelay =
            (index % 4) * 0.12 + "s";
    }

});

// Следим за появлением элементов на экране

const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            // После появления больше не следим за элементом
            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

// Запускаем наблюдение

revealElements.forEach(function(element) {
    revealObserver.observe(element);
});

/* =========================
   SMART HEADER & ACTIVE MENU
========================= */

const pageHeader = document.getElementById("header");

const pageSections = document.querySelectorAll(
    "section[id]"
);

const menuLinks = document.querySelectorAll(
    ".nav-link"
);

// Изменение шапки при прокрутке

function updateHeader() {

    if (window.scrollY > 50) {
        pageHeader.classList.add("scrolled");
    } else {
        pageHeader.classList.remove("scrolled");
    }

}

window.addEventListener("scroll", updateHeader);

updateHeader();


// Автоматическое выделение раздела меню

const sectionObserver = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                menuLinks.forEach(function(link) {

                    link.classList.remove("active");

                    if (link.getAttribute("href") === "#" + currentId) {
                        link.classList.add("active");
                    }

                });

            }

        });

    },
    {
        rootMargin: "-30% 0px -60% 0px"
    }
);

// Следим за всеми разделами

pageSections.forEach(function(section) {
    sectionObserver.observe(section);
});