
// MOBILE MENU

const menuToggle = document.getElementById('menuToggle');
const navigation = document.querySelector('.navigation');

if (menuToggle && navigation) {
    menuToggle.addEventListener('click', () => {
        navigation.classList.toggle('open');
    });

    navigation.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navigation.classList.remove('open');
        });
    });
}


// TOUR CATALOG

const searchInput = document.getElementById('tourSearch');
const regionFilter = document.getElementById('regionFilter');
const sortFilter = document.getElementById('sortFilter');
const toursGrid = document.getElementById('toursGrid');
const resultsCount = document.getElementById('resultsCount');
const emptyState = document.getElementById('emptyState');

const filterButtons = document.querySelectorAll('.filter-btn');

let selectedCategory = 'all';

function filterTours() {
    if (!toursGrid) return;

    const search = searchInput.value.toLowerCase().trim();
    const region = regionFilter.value;

    const cards = Array.from(
        toursGrid.querySelectorAll('.tour-card')
    );

    let visibleCards = cards.filter(card => {
        const title = card.dataset.title.toLowerCase();
        const cardRegion = card.dataset.region;
        const category = card.dataset.category;

        const matchesSearch =
            title.includes(search) ||
            cardRegion.toLowerCase().includes(search);

        const matchesRegion =
            region === 'all' || cardRegion === region;

        const matchesCategory =
            selectedCategory === 'all' ||
            category === selectedCategory;

        return matchesSearch && matchesRegion && matchesCategory;
    });

    const sort = sortFilter.value;

    if (sort === 'cheap') {
        visibleCards.sort((a, b) =>
            Number(a.dataset.price) - Number(b.dataset.price)
        );
    }

    if (sort === 'expensive') {
        visibleCards.sort((a, b) =>
            Number(b.dataset.price) - Number(a.dataset.price)
        );
    }

    cards.forEach(card => {
        card.style.display = 'none';
    });

    visibleCards.forEach(card => {
        card.style.display = '';
        toursGrid.appendChild(card);
    });

    resultsCount.textContent =
        `${visibleCards.length} путешествий`;

    emptyState.hidden = visibleCards.length !== 0;
}


// CATEGORY FILTERS

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn =>
            btn.classList.remove('active')
        );

        button.classList.add('active');

        selectedCategory = button.dataset.category;

        filterTours();
    });
});


// SEARCH AND SORT

if (searchInput) {
    searchInput.addEventListener('input', filterTours);
}

if (regionFilter) {
    regionFilter.addEventListener('change', filterTours);
}

if (sortFilter) {
    sortFilter.addEventListener('change', filterTours);
}

filterTours();


// ====================================
// TOUR DETAILS PAGE
// ====================================

const tourData = {
    1: {
        title: 'Иссык-Куль: отдых у озера',
        location: 'ИССЫК-КУЛЬСКАЯ ОБЛАСТЬ',
        region: 'Иссык-Куль',
        price: 8500,
        duration: 3,
        category: 'Озеро',
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1800',
        description: 'Открой для себя жемчужину Кыргызстана. Иссык-Куль — это удивительное сочетание горных пейзажей, чистого воздуха, красивых пляжей и незабываемой атмосферы отдыха.',
        program: [
            ['День 1', 'Прибытие и знакомство', 'Выезд из Бишкека, дорога к Иссык-Кулю, знакомство с побережьем и отдых.'],
            ['День 2', 'Красота озера', 'Прогулки вдоль берега, красивые панорамы и свободное время.'],
            ['День 3', 'Возвращение домой', 'Завтрак, свободное время и возвращение в Бишкек.']
        ],
        included: ['Транспорт', 'Сопровождение гида', 'Проживание', 'Экскурсионная программа']
    },

    2: {
        title: 'Ала-Куль: горный маршрут',
        location: 'ИССЫК-КУЛЬСКАЯ ОБЛАСТЬ',
        region: 'Иссык-Куль',
        price: 12500,
        duration: 4,
        category: 'Горы',
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1800',
        description: 'Высокогорное приключение для любителей природы. Маршрут проходит через величественные горы и открывает виды на невероятное бирюзовое озеро Ала-Куль.',
        program: [
            ['День 1', 'Дорога в горы', 'Прибытие в Каракол и подготовка к путешествию.'],
            ['День 2', 'Горная тропа', 'Поход по живописным горным маршрутам с гидом.'],
            ['День 3', 'Альпийские пейзажи', 'Знакомство с природой высокогорья и отдых.'],
            ['День 4', 'Возвращение', 'Завершение маршрута и возвращение.']
        ],
        included: ['Транспорт', 'Гид', 'Питание по программе', 'Сопровождение группы']
    },

    3: {
        title: 'Сон-Куль: жизнь кочевников',
        location: 'НАРЫНСКАЯ ОБЛАСТЬ',
        region: 'Нарын',
        price: 9500,
        duration: 2,
        category: 'Культура',
        image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=1800',
        description: 'Погрузись в атмосферу кыргызских кочевых традиций. Сон-Куль — высокогорное озеро, окружённое пастбищами, юртами и красивыми горными пейзажами.',
        program: [
            ['День 1', 'Мир кочевников', 'Дорога к озеру, размещение в юрточном лагере и знакомство с традициями.'],
            ['День 2', 'Природа Сон-Куля', 'Утро среди гор, прогулки и возвращение.']
        ],
        included: ['Транспорт', 'Проживание в юрте', 'Завтрак', 'Экскурсия']
    },

    4: {
        title: 'Алайская долина',
        location: 'ОШСКАЯ ОБЛАСТЬ',
        region: 'Ош',
        price: 15000,
        duration: 5,
        category: 'Приключения',
        image: 'https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1800',
        description: 'Открой юг Кыргызстана и невероятные пейзажи Алайской долины. Это путешествие среди масштабных горных вершин и просторов Памира.',
        program: [
            ['День 1', 'Знакомство с югом', 'Прибытие в Ош и начало путешествия.'],
            ['День 2', 'Дорога в Алай', 'Путешествие по живописным дорогам.'],
            ['День 3', 'Горные панорамы', 'Знакомство с природой Алайской долины.'],
            ['День 4', 'Свободный день', 'Фотографии и прогулки.'],
            ['День 5', 'Возвращение', 'Завершение программы.']
        ],
        included: ['Транспорт', 'Гид', 'Проживание', 'Экскурсии']
    },

    5: {
        title: 'Арсланбоб: ореховые леса',
        location: 'ДЖАЛАЛ-АБАДСКАЯ ОБЛАСТЬ',
        region: 'Джалал-Абад',
        price: 7000,
        duration: 2,
        category: 'Природа',
        image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1800',
        description: 'Путешествие в знаменитые ореховые леса Арсланбоба. Здесь тебя ждут водопады, горные тропы и уникальная природа.',
        program: [
            ['День 1', 'Лесные пейзажи', 'Прибытие, прогулка по окрестностям и знакомство с природой.'],
            ['День 2', 'Водопады', 'Посещение водопадов и возвращение.']
        ],
        included: ['Транспорт', 'Гид', 'Экскурсия']
    },

    6: {
        title: 'Джети-Огуз: красные скалы',
        location: 'ИССЫК-КУЛЬСКАЯ ОБЛАСТЬ',
        region: 'Иссык-Куль',
        price: 6500,
        duration: 1,
        category: 'Приключения',
        image: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=1800',
        description: 'Одно из самых узнаваемых мест Кыргызстана. Джети-Огуз известен своими красными скалами, горными ущельями и красивыми природными ландшафтами.',
        program: [
            ['Утро', 'Начало путешествия', 'Выезд к ущелью Джети-Огуз.'],
            ['День', 'Красные скалы', 'Прогулка, фотографии и знакомство с местностью.'],
            ['Вечер', 'Возвращение', 'Завершение экскурсии.']
        ],
        included: ['Транспорт', 'Сопровождение', 'Экскурсия']
    }
};


function renderTourDetail() {
    const container = document.getElementById('tourDetail');

    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const tour = tourData[id];

    if (!tour) {
        container.innerHTML = `
            <section class="detail-not-found">
                <h1>Тур не найден</h1>
                <p>К сожалению, такого путешествия нет.</p>
                <a href="tours.html" class="primary-btn">
                    Вернуться к турам ↗
                </a>
            </section>
        `;
        return;
    }

    document.title = `${tour.title} — JOL.KG`;

    container.innerHTML = `
        <section class="detail-hero"
            style="background-image:
            linear-gradient(90deg, rgba(10,25,18,.8), rgba(10,25,18,.15)),
            url('${tour.image}')">

            <div class="detail-hero-content">
                <span class="catalog-label">
                    JOL.KG / ${tour.region.toUpperCase()}
                </span>

                <h1>${tour.title}</h1>

                <p>${tour.location}</p>

                <a href="#booking" class="primary-btn">
                    Забронировать ↗
                </a>
            </div>
        </section>

        <section class="detail-content">

            <div class="detail-main">

                <div class="detail-facts">
                    <div>
                        <span>СТОИМОСТЬ</span>
                        <strong>${tour.price.toLocaleString('ru-RU')} сом</strong>
                    </div>

                    <div>
                        <span>ДЛИТЕЛЬНОСТЬ</span>
                        <strong>${tour.duration} ${tour.duration === 1 ? 'день' : 'дня'}</strong>
                    </div>

                    <div>
                        <span>КАТЕГОРИЯ</span>
                        <strong>${tour.category}</strong>
                    </div>
                </div>

                <div class="detail-description">
                    <span class="section-tag">О ПУТЕШЕСТВИИ</span>
                    <h2>Твоё следующее<br>приключение.</h2>
                    <p>${tour.description}</p>
                </div>

                <div class="program-section">
                    <span class="section-tag">ПРОГРАММА ТУРА</span>
                    <h2>Маршрут путешествия</h2>

                    <div class="program-list">
                        ${tour.program.map((item, index) => `
                            <article class="program-item">
                                <div class="program-number">
                                    ${String(index + 1).padStart(2, '0')}
                                </div>

                                <div>
                                    <span>${item[0]}</span>
                                    <h3>${item[1]}</h3>
                                    <p>${item[2]}</p>
                                </div>
                            </article>
                        `).join('')}
                    </div>
                </div>

                <div class="included-section">
                    <span class="section-tag">ЧТО ВКЛЮЧЕНО</span>
                    <h2>В стоимость входит</h2>

                    <div class="included-list">
                        ${tour.included.map(item => `
                            <div class="included-item">
                                <span>✓</span>
                                ${item}
                            </div>
                        `).join('')}
                    </div>
                </div>

            </div>

            <aside class="booking-card" id="booking">
                <span class="section-tag">ТВОЁ ПУТЕШЕСТВИЕ</span>

                <h3>Забронировать тур</h3>

                <div class="booking-price">
                    <strong>${tour.price.toLocaleString('ru-RU')}</strong>
                    <span>сом / человек</span>
                </div>

                <form id="bookingForm">

                    <label for="customerName">Ваше имя</label>
                    <input id="customerName"
                        type="text"
                        placeholder="Введите имя"
                        required
                        minlength="2">

                    <label for="customerPhone">Номер телефона</label>
                    <input id="customerPhone"
                        type="tel"
                        placeholder="+996 700 000 000"
                        required>

                    <label for="tourDate">Дата путешествия</label>
                    <input id="tourDate"
                        type="date"
                        required>

                    <label for="tourPeople">Количество человек</label>
                    <select id="tourPeople">
                        <option value="1">1 человек</option>
                        <option value="2">2 человека</option>
                        <option value="3">3 человека</option>
                        <option value="4">4 человека</option>
                        <option value="5">5 человек</option>
                    </select>

                    <div class="booking-total">
                        <span>Итого</span>
                        <strong id="bookingTotal">
                            ${tour.price.toLocaleString('ru-RU')} сом
                        </strong>
                    </div>

                    <button type="submit" class="booking-submit">
                        Отправить заявку ↗
                    </button>

                    <p class="booking-note">
                        Демонстрационная форма. Заявка пока не отправляется на сервер.
                    </p>

                </form>
            </aside>

        </section>
    `;
}


// BOOKING FORM DEMO

function setupBookingForm() {
    const form = document.getElementById('bookingForm');

    if (!form) return;

    const id = new URLSearchParams(window.location.search).get('id');
    const tour = tourData[id];

    const people = document.getElementById('tourPeople');
    const total = document.getElementById('bookingTotal');
    const date = document.getElementById('tourDate');

    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split('T')[0];

    date.min = localDate;

    people.addEventListener('change', () => {
        const amount = tour.price * Number(people.value);

        total.textContent =
            amount.toLocaleString('ru-RU') + ' сом';
    });

    form.addEventListener('submit', event => {
        event.preventDefault();

        if (!form.reportValidity()) return;

        alert(
            'Демонстрационная заявка заполнена!\n' +
            'Для реального бронирования необходимо подключить Django Backend.'
        );
    });
}

renderTourDetail();
setupBookingForm();


// =========================
// LOGIN FORM
// =========================

const loginForm = document.getElementById('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        if (!email || !password) {
            alert('Заполни все поля!');
            return;
        }

        alert('Форма входа работает! Авторизация появится после подключения backend.');
    });
}


// =========================
// REGISTER FORM
// =========================

const registerForm = document.getElementById('registerForm');

if (registerForm) {
    registerForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const name = document.getElementById('registerName').value.trim();
        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            alert('Пароли не совпадают!');
            return;
        }

        if (password.length < 6) {
            alert('Пароль должен содержать минимум 6 символов!');
            return;
        }

        alert('Форма регистрации работает! Создание аккаунта появится после подключения backend.');
    });
}
