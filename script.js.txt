document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. КАНВАС: СНЕЖИНКИ И СТИЛИЗОВАННАЯ ЁЛОЧКА
    // ==========================================
    const canvas = document.getElementById('bgCanvas');
    const ctx = canvas.getContext('2d');
    let width, height;

    function resizeCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Генерация снежинок
    const snowflakes = Array.from({ length: 90 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 3.5 + 1.5,
        speedY: Math.random() * 1.5 + 0.6,
        speedX: (Math.random() - 0.5) * 0.8
    }));

    let garlandPhase = 0;

    function drawStylizedTree() {
        const treeX = width - 130;
        const treeY = height - 30;
        if (width < 500) return; // На узких экранах делаем компактнее или скрываем край

        ctx.save();
        // Ствол
        ctx.fillStyle = '#5c3317';
        ctx.fillRect(treeX - 12, treeY - 30, 24, 30);

        // Ярусы ёлки с неоновой обводкой
        const tiers = [
            { yOffset: 30, w: 130, h: 80 },
            { yOffset: 85, w: 105, h: 75 },
            { yOffset: 135, w: 80, h: 65 },
            { yOffset: 180, w: 50, h: 55 }
        ];

        tiers.forEach(tier => {
            ctx.beginPath();
            ctx.moveTo(treeX, treeY - tier.yOffset - tier.h);
            ctx.lineTo(treeX - tier.w / 2, treeY - tier.yOffset);
            ctx.lineTo(treeX + tier.w / 2, treeY - tier.yOffset);
            ctx.closePath();

            const grad = ctx.createLinearGradient(treeX - tier.w / 2, treeY - tier.yOffset, treeX + tier.w / 2, treeY - tier.yOffset - tier.h);
            grad.addColorStop(0, 'rgba(0, 255, 135, 0.55)');
            grad.addColorStop(1, 'rgba(0, 195, 255, 0.55)');
            ctx.fillStyle = grad;
            ctx.fill();

            ctx.lineWidth = 2;
            ctx.strokeStyle = '#00ff87';
            ctx.stroke();
        });

        // Звезда на макушке
        const starY = treeY - 242;
        ctx.beginPath();
        ctx.arc(treeX, starY, 10, 0, Math.PI * 2);
        ctx.fillStyle = '#ff007f';
        ctx.shadowColor = '#ff007f';
        ctx.shadowBlur = 15;
        ctx.fill();
        ctx.shadowBlur = 0;

        // Мигающие шарики-гирлянды
        const colors = ['#ff007f', '#ff7b00', '#00c3ff', '#ffff00'];
        const ornaments = [
            { dx: -25, dy: -50 }, { dx: 25, dy: -55 }, { dx: 0, dy: -70 },
            { dx: -20, dy: -105 }, { dx: 22, dy: -110 }, { dx: -12, dy: -155 },
            { dx: 14, dy: -160 }, { dx: 0, dy: -200 }
        ];

        ornaments.forEach((o, idx) => {
            ctx.beginPath();
            ctx.arc(treeX + o.dx, treeY + o.dy, 5, 0, Math.PI * 2);
            const colorIdx = (idx + Math.floor(garlandPhase)) % colors.length;
            ctx.fillStyle = colors[colorIdx];
            ctx.fill();
        });

        ctx.restore();
    }

    function animateCanvas() {
        ctx.clearRect(0, 0, width, height);
        garlandPhase += 0.04;

        drawStylizedTree();

        // Снежинки
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        snowflakes.forEach(flake => {
            ctx.beginPath();
            ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
            ctx.fill();

            flake.y += flake.speedY;
            flake.x += flake.speedX;

            if (flake.y > height) {
                flake.y = -5;
                flake.x = Math.random() * width;
            }
            if (flake.x > width) flake.x = 0;
            if (flake.x < 0) flake.x = width;
        });

        requestAnimationFrame(animateCanvas);
    }
    animateCanvas();

    // ==========================================
    // 2. ОЧЕРЕДЬ ОБЪЯВЛЕНИЙ И ЛЕНТА (ПО 3 ПРОКРУТКИ НА КАЖДЫЙ)
    // ==========================================
    const STORAGE_KEY = 'sms_dating_queue_2000';
    const MY_IDS_KEY = 'sms_dating_my_ids';

    // Стартовые объявления, чтобы лента бежала сразу
    const defaultQueue = [
        { id: 1, name: 'Ангел_2005', phone: '+7 (999) 123-45-67', text: 'Ищу парня для прогулок под снегом и походов в кино!' },
        { id: 2, name: 'DJ_Night', phone: '+7 (903) 777-00-22', text: 'Познакомлюсь с весёлой девушкой, пиши SMS или звони!' },
        { id: 3, name: 'Снегурочка', phone: '+7 (916) 555-88-99', text: 'С наступающим! Кто хочет поболтать перед Новым годом?' }
    ];

    let queue = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultQueue;
    let myIds = JSON.parse(localStorage.getItem(MY_IDS_KEY)) || [];

    function saveState() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(queue));
        localStorage.setItem(MY_IDS_KEY, JSON.stringify(myIds));
    }

    const tickerTrack = document.getElementById('tickerTrack');
    const tickerViewport = document.querySelector('.ticker-viewport');

    let currentIndex = 0;      // Индекс текущего элемента из очереди
    let currentPass = 1;       // Текущий проход (1, 2 или 3)
    let posX = tickerViewport.offsetWidth;
    const speed = 2.4;         // Скорость движения ленты (px за кадр)

    function loadCurrentTickerItem() {
        if (queue.length === 0) {
            tickerTrack.innerHTML = `<span class="ticker-msg">✨ Эфир свободен! Оставь свой номер первым! ✨</span>`;
            posX = tickerViewport.offsetWidth;
            return;
        }

        if (currentIndex >= queue.length) {
            currentIndex = 0;
        }

        const item = queue[currentIndex];
        tickerTrack.innerHTML = `
            <span class="ticker-phone">📞 ${escapeHTML(item.phone)}</span>
            <span class="ticker-name">[${escapeHTML(item.name)}]:</span>
            <span class="ticker-msg">${escapeHTML(item.text)}</span>
            <span class="ticker-pass-badge">(повтор ${currentPass} из 3)</span>
        `;
        posX = tickerViewport.offsetWidth;
    }

    function runTickerLoop() {
        posX -= speed;
        tickerTrack.style.transform = `translateX(${posX}px)`;

        const textWidth = tickerTrack.offsetWidth;

        // Когда строка полностью ушла за левый край экрана
        if (posX < -textWidth) {
            if (queue.length > 0) {
                if (currentPass < 3) {
                    // Крутим этот же номер ещё раз (до 3 раз)
                    currentPass++;
                } else {
                    // Открутили 3 раза -> берём следующий из очереди по кругу
                    currentPass = 1;
                    currentIndex = (currentIndex + 1) % queue.length;
                }
            }
            loadCurrentTickerItem();
        }

        requestAnimationFrame(runTickerLoop);
    }

    // Запуск бесконечной ленты
    loadCurrentTickerItem();
    runTickerLoop();

    // ==========================================
    // 3. ДОБАВЛЕНИЕ И УДАЛЕНИЕ В 1 КЛИК
    // ==========================================
    const form = document.getElementById('datingForm');
    const myPostsList = document.getElementById('myPostsList');

    function renderMyPosts() {
        const myPosts = queue.filter(item => myIds.includes(item.id));
        if (myPosts.length === 0) {
            myPostsList.innerHTML = `<p class="empty-msg">Ты пока ничего не отправил(а) или уже удалил(а).</p>`;
            return;
        }

        myPostsList.innerHTML = myPosts.map(post => `
            <div class="post-card">
                <div class="post-info">
                    <strong>${escapeHTML(post.phone)} — ${escapeHTML(post.name)}</strong>
                    <span>${escapeHTML(post.text)}</span>
                </div>
                <button class="btn-delete-one-click" data-id="${post.id}">🗑 Убрать в 1 клик</button>
            </div>
        `).join('');
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('userName').value.trim();
        const phone = document.getElementById('userPhone').value.trim();
        const text = document.getElementById('userText').value.trim();

        const newItem = {
            id: Date.now(),
            name,
            phone,
            text
        };

        queue.push(newItem);
        myIds.push(newItem.id);
        saveState();

        // Если очередь была пустой, сразу запускаем новый элемент
        if (queue.length === 1) {
            currentIndex = 0;
            currentPass = 1;
            loadCurrentTickerItem();
        }

        renderMyPosts();
        form.reset();
    });

    // Удаление в один клик (делегирование)
    myPostsList.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-delete-one-click')) {
            const idToRemove = Number(e.target.dataset.id);
            const removedIdx = queue.findIndex(item => item.id === idToRemove);

            queue = queue.filter(item => item.id !== idToRemove);
            myIds = myIds.filter(id => id !== idToRemove);
            saveState();

            // Если удалили тот элемент, который прямо сейчас бежит по экрану
            if (removedIdx === currentIndex) {
                currentPass = 1;
                if (currentIndex >= queue.length) currentIndex = 0;
                loadCurrentTickerItem();
            } else if (removedIdx < currentIndex) {
                currentIndex = Math.max(0, currentIndex - 1);
            }

            renderMyPosts();
        }
    });

    renderMyPosts();

    // ==========================================
    // 4. МОДАЛЬНЫЕ ОКНА (ОФЕРТА И 152-ФЗ)
    // ==========================================
    document.querySelectorAll('.modal-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
