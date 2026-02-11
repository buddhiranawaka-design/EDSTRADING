// Vehicle Data
const vehicles = [
    {
        id: 1,
        name: "Toyota Land Cruiser",
        price: "¥4,500,000",
        year: 2019,
        image: "https://images.unsplash.com/photo-1594502184342-28efcb0a5748?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        details: {
            en: "Automatic, 4WD, Low Mileage",
            jp: "オートマチック, 4WD, 低走行距離"
        }
    },
    {
        id: 2,
        name: "Mercedes-Benz C-Class",
        price: "¥3,200,000",
        year: 2018,
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        details: {
            en: "Luxury Sedan, Leather Interior",
            jp: "高級セダン, レザーインテリア"
        }
    },
    {
        id: 3,
        name: "Nissan GT-R",
        price: "¥12,000,000",
        year: 2020,
        image: "https://images.unsplash.com/photo-1624194436654-20b1e4c3ea8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        details: {
            en: "Performance, Twin Turbo",
            jp: "高性能, ツインターボ"
        }
    },
    {
        id: 4,
        name: "Honda Vezel",
        price: "¥2,100,000",
        year: 2017,
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        details: {
            en: "Hybrid, Economical",
            jp: "ハイブリッド, 経済的"
        }
    }
];

// Translations
const translations = {
    en: {
        "nav-home": "Home",
        "nav-stock": "Stock",
        "nav-about": "About",
        "nav-contact": "Contact",
        "hero-title": "Find Your Dream Car",
        "hero-subtitle": "Premium vehicles for export and local sales in Nara.",
        "cta-inventory": "View Inventory",
        "section-inventory": "Latest Arrivals",
        "about-text": "We are dedicated to providing the highest quality vehicles to our customers. Located in Yamatotakada, Nara, we serve both local and international clients with transparency and trust.",
        "contact-address": "Address",
        "contact-phone": "Phone",
        "contact-email": "Email",
        "btn-details": "View Details"
    },
    jp: {
        "nav-home": "ホーム",
        "nav-stock": "在庫一覧",
        "nav-about": "私たちについて",
        "nav-contact": "お問い合わせ",
        "hero-title": "理想の一台を見つけよう",
        "hero-subtitle": "奈良から世界へ、最高品質の車をお届けします。",
        "cta-inventory": "在庫を見る",
        "section-inventory": "新着車両",
        "about-text": "私たちEDSTRADINGは、お客様に最高品質の車両を提供することに尽力しています。奈良県大和高田市を拠点に、国内外のお客様へ信頼と透明性のあるサービスをお届けします。",
        "contact-address": "住所",
        "contact-phone": "電話番号",
        "contact-email": "メール",
        "btn-details": "詳細を見る"
    }
};

// State
let currentLang = 'en';

// DOM Elements
const langToggleBtn = document.getElementById('lang-toggle');
const currentLangSpan = document.getElementById('current-lang');
const vehicleGrid = document.getElementById('vehicle-grid');
const yearSpan = document.getElementById('year');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const nav = document.querySelector('.nav');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set initial state
    updateLanguageButton();
    renderVehicles();
    updateYear();

    // Event Listeners
    langToggleBtn.addEventListener('click', toggleLanguage);
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-list a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
        });
    });
});

// Functions
function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'jp' : 'en';
    updateLanguageButton();
    updateContent();
    renderVehicles();
}

function updateLanguageButton() {
    // Show the language option the user can switch TO
    // If current is EN, show JP. If current is JP, show EN.
    currentLangSpan.textContent = currentLang === 'en' ? 'JP' : 'EN';
}

function updateContent() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[currentLang] && translations[currentLang][key]) {
            element.textContent = translations[currentLang][key];
        }
    });
}

function renderVehicles() {
    vehicleGrid.innerHTML = '';
    vehicles.forEach(vehicle => {
        const card = document.createElement('div');
        card.className = 'vehicle-card';

        const detailsText = vehicle.details[currentLang];

        // Handle button text translation explicitly if needed, or stick to details
        const buttonText = currentLang === 'en' ? 'View Details' : '詳細を見る';

        card.innerHTML = `
            <img src="${vehicle.image}" alt="${vehicle.name}" class="vehicle-image">
            <div class="vehicle-info">
                <h3 class="vehicle-title">${vehicle.name} <span style="font-size:0.8em; color:#8892b0">(${vehicle.year})</span></h3>
                <p class="vehicle-price">${vehicle.price}</p>
                <p class="vehicle-details">${detailsText}</p>
                <button class="btn-outline" style="width:100%">${buttonText}</button>
            </div>
        `;
        vehicleGrid.appendChild(card);
    });
}

function updateYear() {
    yearSpan.textContent = new Date().getFullYear();
}

function toggleMobileMenu() {
    nav.classList.toggle('active');
}
