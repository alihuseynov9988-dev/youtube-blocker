// ==UserScript==
// @name         YouTube Qorxu Videosu Bloklayıcı
// @namespace    http://tampermonkey.net
// @version      1.0
// @description  YouTube-da qorxulu videoları açar sözlərə görə gizlədir
// @author       Siz
// @match        https://youtube.com*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    // Gizlədiləcək açar sözlərin siyahısı (istədiyiniz sözü əlavə edə bilərsiniz)
    const qadağanSözlər = [
        'qorxulu', 'qorxu', 'vahiməli', 'ruhlar', 'cinlər', 'kabus', 'cin vurma',
        'horror', 'scary', 'creepy', 'jumpscare', 'ghost', 'paranormal',
        'хоррор', 'ужасы', 'пугающие', 'призраки', 'мистика', 'страшные истории'
    ];

    function videolarıGizlə() {
        // YouTube-dakı bütün video bloklarını seçirik
        const videolar = document.querySelectorAll('ytd-rich-item-renderer, ytd-video-renderer, ytd-compact-video-renderer');

        videolar.forEach(video => {
            const başlığElementi = video.querySelector('#video-title');
            if (başlığElementi) {
                const videoAdı = başlığElementi.textContent.toLowerCase();
                
                // Videonun adında qadağan olunmuş sözün olub-olmadığını yoxlayırıq
                const qorxuludurmu = qadağanSözlər.some(söz => videoAdı.includes(söz));
                
                if (qorxuludurmu) {
                    video.style.display = 'none'; // Videonu ekrandan gizlədir
                }
            }
        });
    }

    // YouTube dinamik yükləndiyi üçün hər 0.5 saniyədən bir səhifəni yoxlayır
    setInterval(videolarıGizlə, 500);
})();
