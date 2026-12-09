/* Light/dark theme for msoaresfurtado.com. The choice is remembered in this browser. */
(function () {
    var KEY = 'msf-theme';
    var root = document.documentElement;
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    root.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');

    document.addEventListener('click', function (event) {
        var button = event.target.closest && event.target.closest('#theme-toggle');
        if (!button) return;
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem(KEY, next); } catch (e) {}
    });
})();
