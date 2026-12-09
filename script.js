// === 1. ЛОГИКА БЕГУЩЕЙ ЛЕНТЫ (ОЧЕРЕДЬ ПО 3 ПРОКРУТКИ НА КАЖДОЕ ОБЪЯВЛЕНИЕ) ===
const STORAGE_KEY_POSTS = 'sms_dating_posts_2005';
const STORAGE_KEY_MY_ID = 'sms_dating_my_post_id';

// Начальные демо-объявления
const defaultPosts = [
    { id: 1, phone: '+7 (916) 555-20-05', text: 'Ищу симпатичную снегурочку для встречи Нового года! Пиши SMS!' },
    { id: 2, phone: '+7 (903) 777-88-99', text: 'Скучно... Поболтаем по душам? Люблю музыку и ночные прогулки ✨' },
    { id: 3, phone: '+7 (926) 123-45-67', text: 'Девчонки, кто пойдет кататься на коньках в субботу? Жду звонка!' }
];

let posts = JSON.parse(localStorage.getItem(STORAGE_KEY_POSTS)) || defaultPosts;
let currentIndex = 0;      // Индекс текущего объявления в очереди
let currentPassCount = 0;  // Сколько раз текущее объявление уже проплыло (0, 1, 2 -> всего 3)

const tickerContent = document.getElementById('tickerContent');
const tickerViewport = document.querySelector('.ticker-viewport');

function playNextTickerPass() {
    if (posts.length === 0) {
        tickerContent.textContent = 'Эфир пуст! Оставь свой номер первым 🎄';
        return;
    }

    // Если индекс вышел за пределы массива — начинаем круг заново
    if (currentIndex >= posts.length) {
        currentIndex = 0;
    }

    const item = posts[currentIndex];
    tickerContent.textContent = `📱 ${item.phone} — ${item.text}   ★   `;

    // Сбрасываем анимацию перед новым запуском
    tickerContent.classList.remove('ticker-animate');
    void tickerContent.offsetWidth; // Принудительный reflow браузера для перезапуска keyframes

    // Рассчитываем длительность пропорционально длине текста, чтобы скорость была комфортной
    const viewportWidth = tickerViewport.offsetWidth || 600;
    const textWidth = tickerContent.offsetWidth || 400;
    const totalDistance = viewportWidth + textWidth;
    const speedPxPerSec = 130; // Скорость движения строки
    const duration = Math.max(5, totalDistance / speedPxPerSec);

    // Задаем начальный сдвиг точно за правый край контейнера и запускаем CSS-анимацию
    tickerContent.style.setProperty('--start-x', `${viewportWidth}px`);
    tickerContent.style.animationDuration = `${duration}s`;
    tickerContent.classList.add('ticker-animate');
}

// Событие окончания одного прохода строки
tickerContent.addEventListener('animationend', () => {
    currentPassCount++;

    // Крутим текущее объявление 3 раза, затем переключаем на следующее из очереди
    if (currentPassCount >= 3) {
        currentPassCount = 0;
        currentIndex = (currentIndex + 1) % posts.length;
    }

    playNextTickerPass();
});

// === 2. ДОБАВЛЕНИЕ И УДАЛЕНИЕ НОМЕРА В 1 КЛИК ===
const datingForm = document.getElementById('datingForm');
const myPostControl = document.getElementById('myPostControl');
const myPostPreview = document.getElementById('myPostPreview');
const deleteMyPostBtn = document.getElementById('deleteMyPostBtn');

function updateMyPostUI() {
    const myId = Number(localStorage.getItem(STORAGE_KEY_MY_ID));
    const myPost = posts.find(p => p.id === myId);

    if (myPost) {
        myPostControl.classList.remove('hidden');
        myPostPreview.textContent = `${myPost.phone}: ${myPost.text}`;
    } else {
        myPostControl.classList.add('hidden');
        localStorage.removeItem(STORAGE_KEY_MY_ID);
    }
}

datingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const phone = document.getElementById('userPhone').value.trim();
    const text = document.getElementById('userText').value.trim();

    if (!phone || !text) return;

    // Если пользователь уже размещал номер, заменяем его старый пост
    const oldMyId = Number(localStorage.getItem(STORAGE_KEY_MY_ID));
    if (oldMyId) {
        posts = posts.filter(p => p.id !== oldMyId);
    }

    const newPost = {
        id: Date.now(),
        phone: phone,
        text: text
    };

    posts.push(newPost);
    localStorage.setItem(STORAGE_KEY_POSTS, JSON.stringify(posts));
    localStorage.setItem(STORAGE_KEY_MY_ID, newPost.id);

    // Ставим новое объявление следующим в показ, чтобы пользователь сразу его увидел
    currentIndex = posts.length - 1;
    currentPassCount = 0;
    playNextTickerPass();

    datingForm.reset();
    updateMyPostUI();
});

// Удаление в 1 клик
deleteMyPostBtn.addEventListener('click', () => {
    const myId = Number(localStorage.getItem(STORAGE_KEY_MY_ID));
    if (!myId) return;

    posts = posts.filter(p => p.id !== myId);
    localStorage.setItem(STORAGE_KEY_POSTS, JSON.stringify(posts));
    localStorage.removeItem(STORAGE_KEY_MY_ID);

    currentIndex = 0;
    currentPassCount = 0;
    playNextTickerPass();
    updateMyPostUI();
});

// Модальные окна
function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
}
function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
}

// === 3. CANVAS: СНЕЖИНКИ И НОВОГОДНЯЯ ЁЛКА ===
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');

let width, height;
let snowflakes = [];

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Создаем снежинки
for (let i = 0; i < 90; i++) {
    snowflakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 3.5 + 1.5,
        speedY: Math.random() * 1.5 + 0.6,
        speedX: Math.random() * 0.8 - 0.4
    });
}

// Рисуем стилизованную новогоднюю ёлку в правом нижнем углу
function drawTree() {
    const baseX = width - 140;
    const baseY = height - 20;

    ctx.save();
    // Ствол
    ctx.fillStyle = '#5c3a21';
    ctx.fillRect(baseX - 15, baseY - 35, 30, 35);

    // Ярусы ёлки
    const tiers = [
        { y: baseY - 35, w: 130, h: 85, color: '#0b6e4f' },
        { y: baseY - 95, w: 100, h: 75, color: '#08a045' },
        { y: baseY - 150, w: 70, h: 65, color: '#21d375' }
    ];

    tiers.forEach(t => {
        ctx.beginPath();
        ctx.moveTo(baseX - t.w / 2, t.y);
        ctx.lineTo(baseX + t.w / 2, t.y);
        ctx.lineTo(baseX, t.y - t.h);
        ctx.closePath();
        ctx.fillStyle = t.color;
        ctx.shadowColor = '#00ff87';
        ctx.shadowBlur = 12;
        ctx.fill();
    });

    // Звезда на макушке
    ctx.fillStyle = '#ffd166';
    ctx.shadowColor = '#ff7b00';
    ctx.shadowBlur = 15;
    ctx.beginPath();
    ctx.arc(baseX, baseY - 220, 10, 0, Math.PI * 2);
    ctx.fill();

    // Мигающие гирлянды
    const colors = ['#ff007f', '#00ffff', '#ffbe0b', '#ff5400'];
    const time = Math.floor(Date.now() / 400);
    const ornaments = [
        { x: baseX - 25, y: baseY - 55 },
        { x: baseX + 30, y: baseY - 50 },
        { x: baseX, y: baseY - 80 },
        { x: baseX - 20, y: baseY - 115 },
        { x: baseX + 18, y: baseY - 110 },
        { x: baseX, y: baseY - 165 }
    ];

    ornaments.forEach((o, idx) => {
        ctx.beginPath();
        ctx.arc(o.x, o.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = colors[(idx + time) % colors.length];
        ctx.fill();
    });

    ctx.restore();
}

function animateCanvas() {
    ctx.clearRect(0, 0, width, height);

    drawTree();

    // Отрисовка снега
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    snowflakes.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        s.y += s.speedY;
        s.x += s.speedX;

        if (s.y > height) {
            s.y = -5;
            s.x = Math.random() * width;
        }
        if (s.x > width) s.x = 0;
        if (s.x < 0) s.x = width;
    });

    requestAnimationFrame(animateCanvas);
}

// Инициализация при загрузке
updateMyPostUI();
playNextTickerPass();
animateCanvas();
