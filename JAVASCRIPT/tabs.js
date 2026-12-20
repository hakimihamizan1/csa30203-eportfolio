/* Tabs, in-page links and missing-image placeholders */
    (function () {
      var tabs = Array.from(document.querySelectorAll('[role="tab"]'));
      var panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

      function show(id) {
        tabs.forEach(function (tab) {
          var on = tab.getAttribute('aria-controls') === id;
          tab.setAttribute('aria-selected', on);
          tab.tabIndex = on ? 0 : -1;
          if (on) {
            var list = tab.parentElement;
            list.scrollLeft = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
          }
        });
        panels.forEach(function (panel) { panel.hidden = panel.id !== id; });
      }

      /* Opens the tab that holds the linked element, e.g. #e or #references */
      function openHash(hash) {
        var target = hash && document.getElementById(hash.slice(1));
        var panel = target && target.closest('[role="tabpanel"]');
        if (!panel) return;
        show(panel.id);
        target.scrollIntoView();
      }

      tabs.forEach(function (tab, i) {
        tab.addEventListener('click', function () {
          var id = tab.getAttribute('aria-controls');
          show(id);
          history.replaceState(null, '', '#' + id);
          document.getElementById('content').scrollIntoView();
        });
        tab.addEventListener('keydown', function (event) {
          var next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
          if (next === undefined) return;
          event.preventDefault();
          var target = tabs[(next + tabs.length) % tabs.length];
          target.focus();
          target.click();
        });
      });

      document.addEventListener('click', function (event) {
        var link = event.target.closest('a[href^="#"]');
        if (!link) return;
        var hash = link.getAttribute('href');
        var target = document.getElementById(hash.slice(1));
        if (!target || !target.closest('[role="tabpanel"]')) return;
        event.preventDefault();
        history.pushState(null, '', hash);
        openHash(hash);
      });

      window.addEventListener('popstate', function () {
        if (location.hash) openHash(location.hash); else show(panels[0].id);
      });

      /* Shows a labelled placeholder until the evidence file is uploaded */
      document.querySelectorAll('.thumb img').forEach(function (img) {
        function missing() {
          var note = document.createElement('span');
          note.className = 'todo';
          note.textContent = '[TODO: add ' + img.getAttribute('src') + ']';
          img.parentElement.removeAttribute('href');
          img.replaceWith(note);
        }
        if (img.complete && img.getAttribute('src') && img.naturalWidth === 0 && img.loading !== 'lazy') missing();
        else img.addEventListener('error', missing);
      });

      show(panels[0].id);
      openHash(location.hash);
    })();
