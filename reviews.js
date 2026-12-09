// reviews.js — Независимый модуль отзывов с переходом в ВК или Telegram
(function initReviewsModule() {
    const container = document.getElementById('reviews-container');
    if (!container) return;

    const STORAGE_REVIEWS = 'sms_dating_reviews_v1';

    // Стартовые отзывы для примера
    const defaultReviews = [
        {
            name: 'Алина_2005',
            social: 'tg',
            username: 'telegram',
            text: 'Офигенный вайб 2000-х! Нашла тут классного парня за 10 минут 🔥'
        },
        {
            name: 'Макс Неон',
            social: 'vk',
            username: 'durov',
            text: 'Снежинки и бегущая строка прямо ностальгию пробили! Спасибо автору!'
        }
    ];

    let reviews = JSON.parse(localStorage.getItem(STORAGE_REVIEWS)) || defaultReviews;

    // Разметка модуля
    container.innerHTML = `
        <h2 style="margin-bottom: 12px; color: #00ff87;">💬 Отзывы участников эфира</h2>
        <p style="font-size: 0.85rem; color: #ccc; margin-bottom: 15px;">
            Нажмите на имя автора отзыва, чтобы написать ему в <strong>ВК</strong> или <strong>Telegram</strong>!
        </p>

        <form id="reviewForm" style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-bottom: 15px;">
            <input type="text" id="revName" placeholder="Ваше имя" required>
            <select id="revSocial">
                <option value="tg">Telegram (@username)</option>
                <option value="vk">ВКонтакте (id или ник)</option>
            </select>
            <input type="text" id="revUsername" placeholder="Ник без @ (например: ivan_99)" required>
            <textarea id="revText" placeholder="Напишите ваш отзыв..." style="grid-column: 1 / -1; height: 65px;" required></textarea>
            <button type="submit" class="btn-glow" style="grid-column: 1 / -1;">⭐ ОСТАВИТЬ ОТЗЫВ</button>
        </form>

        <div id="reviewsList" style="display: flex; flex-direction: column; gap: 10px; max-height: 320px; overflow-y: auto;"></div>
    `;

    const reviewsList = document.getElementById('reviewsList');
    const reviewForm = document.getElementById('reviewForm');

    function renderReviews() {
        reviewsList.innerHTML = '';

        reviews.slice().reverse().forEach(rev => {
            // Формируем прямую ссылку на ВК или Telegram
            const cleanUser = rev.username.replace(/^@/, '').replace(/^https?:\/\/(t\.me|vk\.com)\//, '');
            const profileUrl = rev.social === 'vk'
                ? `https://vk.com{encodeURIComponent(cleanUser)}`
                : `https://t.me{encodeURIComponent(cleanUser)}`;

            const badge = rev.social === 'vk'
                ? '<span style="background:#0077ff; padding:2px 6px; border-radius:4px; font-size:0.75rem;">VK</span>'
                : '<span style="background:#24A1DE; padding:2px 6px; border-radius:4px; font-size:0.75rem;">TG</span>';

            const card = document.createElement('div');
            card.style.cssText = `
                background: rgba(255, 255, 255, 0.08);
                border-left: 4px solid ${rev.social === 'vk' ? '#0077ff' : '#24A1DE'};
                padding: 12px;
                border-radius: 8px;
            `;

            card.innerHTML = `
                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 5px;">
                    ${badge}
                    <a href="${profileUrl}" target="_blank" rel="noopener noreferrer" style="
                        color: #ffd166;
                        font-weight: bold;
                        text-decoration: none;
                        border-bottom: 1px dashed #ffd166;
                    " title="Открыть профиль в ${rev.social === 'vk' ? 'ВКонтакте' : 'Telegram'}">
                        ${escapeHtml(rev.name)} ↗
                    </a>
                </div>
                <p style="font-size: 0.92rem; color: #fff;">${escapeHtml(rev.text)}</p>
            `;

            reviewsList.appendChild(card);
        });
    }

    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, m => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        }[m]));
    }

    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('revName').value.trim();
        const social = document.getElementById('revSocial').value;
        const username = document.getElementById('revUsername').value.trim();
        const text = document.getElementById('revText').value.trim();

        if (!name || !username || !text) return;

        reviews.push({ name, social, username, text });
        localStorage.setItem(STORAGE_REVIEWS, JSON.stringify(reviews));

        reviewForm.reset();
        renderReviews();
    });

    renderReviews();
})();
