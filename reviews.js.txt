(function initReviewsModule() {
    const reviewsContainer = document.getElementById('reviews-slot-container');
    if (!reviewsContainer) return;

    const REVIEWS_KEY = 'sms_dating_reviews_2000';

    // Стили блока отзывов
    const style = document.createElement('style');
    style.textContent = `
        .reviews-section {
            margin-top: 10px;
        }
        .review-form-row {
            display: flex;
            gap: 10px;
            flex-wrap: wrap;
        }
        .review-form-row input,
        .review-form-row select {
            flex: 1;
            min-width: 180px;
            padding: 10px;
            border-radius: 10px;
            border: 2px solid #00ff87;
            background: rgba(20, 15, 45, 0.9);
            color: #fff;
            font-size: 0.95rem;
        }
        .reviews-feed {
            margin-top: 16px;
            display: flex;
            flex-direction: column;
            gap: 10px;
            max-height: 320px;
            overflow-y: auto;
        }
        .review-item {
            background: rgba(255, 255, 255, 0.08);
            padding: 12px;
            border-radius: 10px;
            border-left: 4px solid #ff007f;
        }
        .review-author-link {
            color: #00c3ff;
            font-weight: bold;
            text-decoration: none;
            font-size: 1rem;
            display: inline-flex;
            align-items: center;
            gap: 6px;
        }
        .review-author-link:hover {
            text-decoration: underline;
            color: #00ff87;
        }
        .social-tag {
            font-size: 0.72rem;
            padding: 2px 6px;
            border-radius: 5px;
            background: rgba(0, 195, 255, 0.25);
            color: #fff;
        }
        .review-text {
            margin-top: 6px;
            font-size: 0.92rem;
            color: #f0f0f0;
        }
    `;
    document.head.appendChild(style);

    const defaultReviews = [
        {
            name: 'Алина_Мск',
            social: 'tg',
            username: 'durov',
            text: 'Прям ностальгия по 2006 году! Познакомилась тут с классным парнем за 10 минут!'
        },
        {
            name: 'Максим_99',
            social: 'vk',
            username: 'durov',
            text: 'Очень крутой дизайн, снежинки и бегущая строка — топ!'
        }
    ];

    let reviews = JSON.parse(localStorage.getItem(REVIEWS_KEY)) || defaultReviews;

    reviewsContainer.innerHTML = `
        <section class="reviews-section neon-box">
            <h3>💬 Отзывы участников (жми на имя, чтобы написать в ВК или TG)</h3>
            <form id="reviewForm">
                <div class="review-form-row">
                    <input type="text" id="revName" placeholder="Твоё имя" required maxlength="25">
                    <select id="revSocial">
                        <option value="tg">Telegram</option>
                        <option value="vk">ВКонтакте</option>
                    </select>
                    <input type="text" id="revUsername" placeholder="Ник без @ (например: ivan_2000)" required maxlength="35">
                </div>
                <textarea id="revText" placeholder="Напиши отзыв о чате..." required maxlength="200"></textarea>
                <button type="submit" class="btn-glow">⭐ ОСТАВИТЬ ОТЗЫВ</button>
            </form>
            <div id="reviewsFeed" class="reviews-feed"></div>
        </section>
    `;

    const reviewsFeed = document.getElementById('reviewsFeed');
    const reviewForm = document.getElementById('reviewForm');

    function buildSocialUrl(social, rawUsername) {
        const clean = rawUsername.replace(/^@/, '').replace(/^https?:\/\/(t\.me|vk\.com)\//i, '').trim();
        return social === 'vk'
            ? `https://vk.com{encodeURIComponent(clean)}`
            : `https://t.me{encodeURIComponent(clean)}`;
    }

    function escapeText(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    function renderReviews() {
        reviewsFeed.innerHTML = reviews.map(r => {
            const url = buildSocialUrl(r.social, r.username);
            const badge = r.social === 'vk' ? 'VK' : 'TG';
            return `
                <div class="review-item">
                    <a href="${url}" target="_blank" rel="noopener noreferrer" class="review-author-link" title="Перейти в профиль">
                        👤 ${escapeText(r.name)} <span class="social-tag">${badge} ↗</span>
                    </a>
                    <p class="review-text">${escapeText(r.text)}</p>
                </div>
            `;
        }).join('');
    }

    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('revName').value.trim();
        const social = document.getElementById('revSocial').value;
        const username = document.getElementById('revUsername').value.trim();
        const text = document.getElementById('revText').value.trim();

        reviews.unshift({ name, social, username, text });
        localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
        renderReviews();
        reviewForm.reset();
    });

    renderReviews();
})();
