// ads.js — Независимый модуль рекламного баннера
(function initAdBanner() {
    const adContainer = document.getElementById('ad-slot-container');
    if (!adContainer) return;

    adContainer.innerHTML = `
        <div style="display: flex; flex-direction: column; height: 100%; justify-content: space-between; text-align: center;">
            <span style="font-size: 0.7rem; color: #aaa; text-transform: uppercase; letter-spacing: 1px;">
                Реклама • 18+
            </span>

            <!-- === ВСТАВЬТЕ ВАШ РЕКЛАМНЫЙ КОД (HTML / JS / КАРТИНКУ) НИЖЕ === -->
            <div id="custom-ad-code" style="
                margin: 12px 0;
                padding: 15px;
                border-radius: 12px;
                background: linear-gradient(135deg, rgba(255,0,127,0.25), rgba(0,102,255,0.25));
                border: 1px dashed #ffd166;
                min-height: 220px;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 10px;
            ">
                <div style="font-size: 2rem;">🎁</div>
                <strong style="color: #ffd166; font-size: 1.05rem;">Место для вашего баннера</strong>
                <p style="font-size: 0.85rem; color: #eee;">
                    Здесь может быть ваша реклама, партнерская ссылка или код рекламной сети.
                </p>
                <a href="https://t.me" target="_blank" style="
                    background: #00ff87;
                    color: #000;
                    padding: 8px 14px;
                    border-radius: 8px;
                    text-decoration: none;
                    font-weight: bold;
                    font-size: 0.85rem;
                ">Перейти на сайт партнера</a>
            </div>
            <!-- === КОНЕЦ РЕКЛАМНОГО БЛОКА === -->

            <span style="font-size: 0.72rem; color: #888;">
                По вопросам размещения рекламы пишите админу
            </span>
        </div>
    `;
})();
