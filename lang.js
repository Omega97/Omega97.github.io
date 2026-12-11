// Language switcher + persistence (shared by index.html and index-it.html)
(function () {
    'use strict';

    var currentLang = (document.documentElement.getAttribute('lang') || 'en').toLowerCase();
    currentLang = currentLang.indexOf('it') === 0 ? 'it' : 'en';

    var flagEl = document.getElementById('lang-flag');
    if (flagEl) {
        flagEl.textContent = currentLang === 'it' ? '\u{1F1EE}\u{1F1F9}' : '\u{1F1EC}\u{1F1E7}';
    }

    var switcher = document.getElementById('lang-switcher');
    var currentBtn = document.getElementById('lang-current');
    var dropdown = document.getElementById('lang-dropdown');

    if (!switcher || !currentBtn || !dropdown) {
        return;
    }

    function close() {
        switcher.classList.remove('open');
    }

    currentBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        switcher.classList.toggle('open');
    });

    dropdown.addEventListener('click', function (e) {
        var option = e.target.closest('[data-lang]');
        if (!option) {
            return;
        }
        var lang = option.getAttribute('data-lang');
        close();
        localStorage.setItem('lang', lang);
        if (lang === currentLang) {
            return;
        }
        window.location.href = lang === 'it' ? 'index-it.html' : 'index.html';
    });

    document.addEventListener('click', function (e) {
        if (!switcher.contains(e.target)) {
            close();
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            close();
        }
    });
})();
