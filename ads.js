### 4. Отдельный файл для рекламного баннера: `ads.js`

Загрузите этот файл в корень репозитория рядом с `index.html`. В `index.html` уже предусмотрен контейнер `<div id="ad-slot-container"></div>` и строка `<script src="ads.js"></script>`. Внутрь блока отмечено место, куда можно вставить код РСЯ, Google AdSense или свою картинку-баннер.

```javascript
(function initAdBanner() {
    const adContainer = document.getElementById('ad-slot-container');
    if (!adContainer) return;

    // Добавляем стили рекламного окошка динамически
    const style = document.createElement('style');
    style.textContent = `
        .ad-banner-box {
            background: rgba(10, 10, 25, 0.85);
            border: 2px dashed #ff7b00;
            border-radius: 14px;
            padding: 14px;
            text-align: center;
            position: relative;
            box-shadow: 0 0 15px rgba(255, 123, 0, 0.4);
        }
        .ad-badge {
            position: absolute;
            top: 6px;
            right: 10px;
            font-size: 0.65rem;
            color: rgba(255, 255, 255, 0.5);
            text-transform: uppercase;
        }
        .ad-content-area {
            min-height: 90px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 8px;
        }
        .ad-promo-link {
            display: inline-block;
            padding: 10px 18px;
            background: linear-gradient(90deg, #00c3ff, #ff007f);
            color: #fff;
            text-decoration: none;
            font-weight: bold;
            border-radius: 8px;
            font-size: 0.95rem;
        }
    `;
    document.head.appendChild(style);

    // Разметка рекламного блока
    adContainer.innerHTML = `
        <aside class="ad-banner-box">
            <span class="ad-badge">Реклама</span>
            <div id="custom-ad-code-place" class="ad-content-area">
                <!-- ==================================================== -->
                <!-- ВСТАВЬТЕ ВАШ РЕКЛАМНЫЙ КОД (РСЯ / БАННЕР / СКРИПТ) НИЖЕ -->
                <!-- ==================================================== -->
                <p style="color: #ffd700; font-weight: bold;">🔥 Место для вашего рекламного баннера (728x90 / Адаптивный)</p>
                <a href="https://t.me/" target="_blank" rel="noopener" class="ad-promo-link">Разместить рекламу для аудитории чата →</a>
            </div>
        </aside>
    `;
})();
