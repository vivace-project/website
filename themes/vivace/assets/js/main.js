// Tabs for the admin tour (WAI-ARIA tabs pattern with manual focus handling).
(() => {
  for (const list of document.querySelectorAll('[data-tabs]')) {
    const tabs = Array.from(list.querySelectorAll('[role="tab"]'));

    const select = (tab, focus) => {
      for (const other of tabs) {
        const selected = other === tab;
        other.setAttribute('aria-selected', String(selected));
        other.tabIndex = selected ? 0 : -1;
        const panel = document.getElementById(other.getAttribute('aria-controls'));
        if (panel) {
          panel.classList.toggle('is-active', selected);
        }
      }
      if (focus) {
        tab.focus();
      }
    };

    list.addEventListener('click', (event) => {
      const tab = event.target.closest('[role="tab"]');
      if (tab) {
        select(tab, false);
      }
    });

    list.addEventListener('keydown', (event) => {
      const index = tabs.indexOf(document.activeElement);
      if (index < 0) {
        return;
      }
      const moves = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 };
      if (!(event.key in moves)) {
        return;
      }
      event.preventDefault();
      select(tabs[(moves[event.key] + tabs.length) % tabs.length], true);
    });
  }
})();

// Color mode toggle: automatic (the system's), light, dark. The choice is kept in localStorage; head.html applies it
// before the first paint.
(() => {
  const labels = { auto: 'automatic', light: 'light', dark: 'dark' };
  const next = { auto: 'dark', dark: 'light', light: 'auto' };
  const stored = () => {
    try {
      const mode = localStorage.getItem('vivace-color-mode');
      return mode === 'light' || mode === 'dark' ? mode : 'auto';
    } catch (error) {
      return 'auto';
    }
  };
  const show = (button, mode) => {
    button.dataset.mode = mode;
    button.setAttribute('aria-label', `Color mode: ${labels[mode]}`);
    button.title = `Color mode: ${labels[mode]}`;
  };

  for (const button of document.querySelectorAll('[data-mode-toggle]')) {
    show(button, stored());
    button.addEventListener('click', () => {
      const mode = next[button.dataset.mode] ?? 'auto';
      if (mode === 'auto') {
        delete document.documentElement.dataset.theme;
      } else {
        document.documentElement.dataset.theme = mode;
      }
      try {
        if (mode === 'auto') {
          localStorage.removeItem('vivace-color-mode');
        } else {
          localStorage.setItem('vivace-color-mode', mode);
        }
      } catch (error) {
        // without storage the choice lasts for this page only
      }
      show(button, mode);
    });
  }
})();

// Menu on small screens (a <details>): closes after a choice, on a click outside and with Escape.
(() => {
  for (const menu of document.querySelectorAll('[data-nav-menu]')) {
    menu.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        menu.open = false;
      }
    });
    document.addEventListener('click', (event) => {
      if (menu.open && !menu.contains(event.target)) {
        menu.open = false;
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
  }
})();
