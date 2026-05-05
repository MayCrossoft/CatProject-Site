// Массив данных о котиках
const catsData = [
    {
        "name": "Мейн-кун",
        "breed": "мейн-кун",
        "imageUrl": "https://cataas.com/cat?breed=maine-coon",
        "description": "Крупнейшая порода домашних кошек с кисточками на ушах, мощным телосложением и дружелюбным характером.",
        "fact": "Мейн‑куны — крупнейшие домашние кошки. Некоторые особи могут весить до 12 кг и достигать 1 метра в длину!"
    },
    {
        "name": "Сиамская кошка",
        "breed": "сиамская",
        "imageUrl": "https://cataas.com/cat?breed=siamese",
        "description": "Элегантная кошка с характерным окрасом колор‑пойнт и выразительными голубыми глазами.",
        "fact": "У сиамских кошек глаза могут быть только голубого цвета — это генетическая особенность породы."
    },
    {
        "name": "Шотландская вислоухая",
        "breed": "шотландская вислоухая",
        "imageUrl": "https://cataas.com/cat?breed=scottish-fold",
        "description": "Милая кошка с загнутыми вперёд ушами и круглой мордочкой, известна своим спокойным нравом.",
        "fact": "Характерная особенность — загнутые вперёд уши. Эта мутация возникла естественным путём в Шотландии в 1960‑х годах."
    },
    {
        "name": "Бенгальская кошка",
        "breed": "бенгальская",
        "imageUrl": "https://cataas.com/cat?breed=bengal",
        "description": "Грациозная кошка с леопардовым окрасом, энергичная и игривая.",
        "fact": "Бенгалы — гибридная порода, полученная от скрещивания домашних кошек с азиатскими леопардовыми котами."
  },
  {
    "name": "Персидская кошка",
    "breed": "персидская",
    "imageUrl": "https://cataas.com/cat?breed=persian",
    "description": "Роскошная длинношёрстная кошка с приплюснутой мордочкой и спокойным характером.",
    "fact": "Персы требуют тщательного ухода за шерстью — их нужно вычёсывать ежедневно, чтобы избежать колтунов."
    },
    {
        "name": "Абиссинская кошка",
        "breed": "абиссинская",
        "imageUrl": "https://cataas.com/cat?breed=abyssinian",
        "description": "Изящная кошка с тикированным окрасом и активным темпераментом.",
        "fact": "Абиссинцы очень любознательны и любят забираться на высокие места — шкафы и полки."
    },
    {
        name: "Мейн-кун",
        breed: "мейн-кун",
        imageUrl: "https://example.com/maine-coon.jpg",
        description: "Крупнейшая порода домашних кошек с кисточками на ушах, мощным телосложением и дружелюбным характером.",
        fact: "Мейн‑куны — крупнейшие домашние кошки. Некоторые особи могут весить до 12 кг и достигать 1 метра в длину!"
    },
    {
        name: "Сиамская кошка",
        breed: "сиамская",
        imageUrl: "https://example.com/siamese.jpg",
        description: "Элегантная кошка с характерным окрасом колор‑пойнт и выразительными голубыми глазами.",
        fact: "У сиамских кошек глаза могут быть только голубого цвета — это генетическая особенность породы."
    },
    {
        name: "Шотландская вислоухая",
        breed: "шотландская вислоухая",
        imageUrl: "https://example.com/scottish-fold.jpg",
        description: "Милая кошка с загнутыми вперёд ушами и круглой мордочкой, известна своим спокойным нравом.",
        fact: "Характерная особенность — загнутые вперёд уши. Эта мутация возникла естественным путём в Шотландии в 1960‑х годах."
    },
    {
        name: "Бенгальская кошка",
        breed: "бенгальская",
        imageUrl: "https://example.com/bengal.jpg",
        description: "Грациозная кошка с леопардовым окрасом, энергичная и игривая.",
        fact: "Бенгалы — гибридная порода, полученная от скрещивания домашних кошек с азиатскими леопардовыми котами."
    },
    {
        name: "Персидская кошка",
        breed: "персидская",
        imageUrl: "https://example.com/persian.jpg",
        description: "Роскошная длинношёрстная кошка с приплюснутой мордочкой и спокойным характером.",
        fact: "Персы требуют тщательного ухода за шерстью — их нужно вычёсывать ежедневно, чтобы избежать колтунов."
    },
    {
        name: "Абиссинская кошка",
        breed: "абиссинская",
        imageUrl: "https://example.com/abyssinian.jpg",
        description: "Изящная кошка с тикированным окрасом и активным темпераментом.",
        fact: "Абиссинцы очень любознательны и любят забираться на высокие места — шкафы и полки."
    },
    {
        name: "Британская короткошёрстная",
        breed: "британская короткошёрстная",
        imageUrl: "https://avatars.mds.yandex.net/i?id=d3306388c12cc48fb645370e34795320_l-5253062-images-thumbs&n=13",
        description: "Крепкая кошка с плюшевой шерстью и круглой мордой, известна своим независимым характером.",
        fact: "Британцы — одна из старейших пород, их предки служили крысоловами на кораблях."
    },
    {
        name: "Норвежская лесная",
        breed: "норвежская лесная",
        imageUrl: "https://avatars.mds.yandex.net/i?id=6c5bdc31eac271606b9a4cae94b87ca7_l-3493287-images-thumbs&n=13",
        description: "Мощная длинношёрстная кошка, приспособленная к суровому климату.",
        fact: "У норвежских лесных двойная шерсть с водоотталкивающими свойствами, а на ушах — кисточки, как у рыси."
    },
    {
        name: "Русская голубая",
        breed: "русская голубая",
        imageUrl: "https://avatars.mds.yandex.net/i?id=251e66b4bf60ad02f53bd4c5a0b40c30_l-5233806-images-thumbs&n=13",
        description: "Элегантная кошка с серебристо‑голубой шерстью и изумрудными глазами.",
        fact: "Русская голубая обладает мягкой, плюшевой шерстью, которая кажется шелковистой на ощупь."
    },
    {
        name: "Сибирская кошка",
        breed: "сибирская",
        imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Siberian_adult.jpg/960px-Siberian_adult.jpg?20230301091907",
        description: "Крупная длинношёрстная порода, выведенная в России, с крепким здоровьем и охотничьими навыками.",
        fact: "Сибирские кошки считаются гипоаллергенными — они выделяют меньше белка Fel d1, вызывающего аллергию."
    },
    {
        name: "Персидская кошка",
        breed: "персидская",
        imageUrl: "https://avatars.mds.yandex.net/i?id=9fab64da7f04d39e7de93c48321c2028_l-5878385-images-thumbs&n=13",
        description: "Роскошная длинношёрстная кошка с классической приплюснутой мордочкой, большими круглыми глазами и массивным телосложением. Отличается спокойным и уравновешенным характером.",
        fact: "Классический тип персов имеет менее экстремальные черты морды по сравнению с современными выставочными стандартами — нос расположен чуть ниже уровня глаз."
    },
];


let displayedCats = 6; // Количество изначально отображаемых котиков
const catsPerLoad = 3; // Количество котиков при подгрузке

// Функция создания карточек котиков
function createCatCards(catsToDisplay) {
    const catGrid = document.getElementById('catGrid');
    catGrid.innerHTML = '';

    catsToDisplay.forEach((cat, index) => {
        const card = document.createElement('div');
        card.className = 'cat-card';
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <img src="${cat.imageUrl}" alt="${cat.name}" class="cat-image">
            <div class="cat-info">
                <h2 class="cat-name">${cat.name}</h2>
                <p class="cat-fact">${cat.fact}</p>
            </div>
        `;

        // Открываем модальное окно при клике
        card.addEventListener('click', () => openModal(cat));
        catGrid.appendChild(card);
    });
}

// Функция открытия модального окна
function openModal(cat) {
    const modal = document.getElementById('modal');
    const modalImage = document.getElementById('modalImage');
    const modalName = document.getElementById('modalName');
    const modalDescription = document.getElementById('modalDescription');
    const modalFact = document.getElementById('modalFact');

    modalImage.src = cat.imageUrl;
    modalImage.alt = cat.name;
    modalName.textContent = cat.name;
    modalDescription.textContent = cat.description;
    modalFact.textContent = cat.fact;

    modal.style.display = 'block';
}

// Закрытие модального окна
document.querySelector('.close').addEventListener('click', () => {
    document.getElementById('modal').style.display = 'none';
});

// Закрытие при клике вне окна
window.addEventListener('click', (e) => {
    const modal = document.getElementById('modal');
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Фильтр по породам
function populateBreedFilter() {
    const filter = document.getElementById('breedFilter');
    const breeds = [...new Set(catsData.map(cat => cat.breed))];

    breeds.forEach(breed => {
        const option = document.createElement('option');
        option.value = breed;
        option.textContent = breed.charAt(0).toUpperCase() + breed.slice(1);
        filter.appendChild(option);
    });
}

// Поиск и фильтрация
function filterAndSearchCats() {
    const breedFilter = document.getElementById('breedFilter').value;
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();

    let filteredCats = catsData;

    if (breedFilter) {
        filteredCats = filteredCats.filter(cat => cat.breed === breedFilter);
    }

    if (searchTerm) {
        filteredCats = filteredCats.filter(cat =>
            cat.name.toLowerCase().includes(searchTerm) ||
            cat.breed.toLowerCase().includes(searchTerm)
        );
    }

    createCatCards(filteredCats.slice(0, displayedCats));
    updateLoadMoreButton(filteredCats);
}

// Обновление кнопки «Загрузить ещё»
function updateLoadMoreButton(cats) {
    const loadMoreBtn = document.getElementById('loadMore');
    if (displayedCats >= cats.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

// Подгрузка дополнительных карточек
document.getElementById('loadMore').addEventListener('click', () => {
    displayedCats += catsPerLoad;
    filterAndSearchCats();
});

// Переключение темы
document.getElementById('themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const themeBtn = document.getElementById('themeToggle');
    themeBtn.textContent = document.body.classList.contains('dark-theme')
        ? 'Светлая тема'
        : 'Тёмная тема';
});

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    populateBreedFilter();
    filterAndSearchCats();

    // Добавляем обработчики событий для поиска и фильтрации
    document.getElementById('breedFilter').addEventListener('change', filterAndSearchCats);
    document.getElementById('searchInput').addEventListener('input', filterAndSearchCats);
});
