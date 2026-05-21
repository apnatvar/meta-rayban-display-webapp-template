(function() {
  'use strict';

  var CONFIG = {
    appName: 'Meta Glasses Web App',
    storageKey: 'meta_glasses_webapp_template'
  };

  var state = {
    currentScreen: 'home',
    history: []
  };

  var screens = {};

  function collectScreens() {
    document.querySelectorAll('.screen').forEach(function(screen) {
      screens[screen.id] = screen;
    });
  }

  function activeScreen() {
    return screens[state.currentScreen] || document;
  }

  function focusables() {
    return Array.prototype.slice.call(
      activeScreen().querySelectorAll('.focusable:not([disabled]):not(.hidden)')
    );
  }

  function focusFirst() {
    var items = focusables();
    if (items.length > 0) {
      items[0].focus();
    }
  }

  function moveFocus(direction) {
    var items = focusables();
    if (items.length === 0) return;

    var index = items.indexOf(document.activeElement);
    var delta = direction === 'up' || direction === 'left' ? -1 : 1;
    var nextIndex = index < 0 ? 0 : (index + delta + items.length) % items.length;

    items[nextIndex].focus();
    items[nextIndex].scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function navigateTo(screenId, addHistory) {
    if (!screens[screenId]) return;

    if (addHistory !== false && state.currentScreen !== screenId) {
      state.history.push(state.currentScreen);
    }

    Object.keys(screens).forEach(function(id) {
      screens[id].classList.toggle('hidden', id !== screenId);
    });

    state.currentScreen = screenId;
    updateStatus();
    focusFirst();
  }

  function navigateBack() {
    var previous = state.history.pop();
    if (previous) {
      navigateTo(previous, false);
    } else {
      navigateTo('home', false);
    }
  }

  function updateStatus(text) {
    var status = document.getElementById('status');
    if (status) {
      status.textContent = text || CONFIG.appName;
    }
  }

  function handleAction(action) {
    switch (action) {
      case 'about':
        navigateTo('about');
        break;
      case 'back':
        navigateBack();
        break;
      case 'primary':
        updateStatus('Primary action');
        break;
      default:
        updateStatus('Unhandled: ' + action);
    }
  }

  function setupEvents() {
    document.addEventListener('click', function(event) {
      var actionElement = event.target.closest('[data-action]');
      if (actionElement) {
        handleAction(actionElement.dataset.action);
      }
    });

    document.addEventListener('keydown', function(event) {
      switch (event.key) {
        case 'ArrowUp':
          moveFocus('up');
          event.preventDefault();
          break;
        case 'ArrowDown':
          moveFocus('down');
          event.preventDefault();
          break;
        case 'ArrowLeft':
          moveFocus('left');
          event.preventDefault();
          break;
        case 'ArrowRight':
          moveFocus('right');
          event.preventDefault();
          break;
        case 'Enter':
          if (document.activeElement && document.activeElement.classList.contains('focusable')) {
            document.activeElement.click();
            event.preventDefault();
          }
          break;
        case 'Escape':
        case 'Backspace':
          navigateBack();
          event.preventDefault();
          break;
      }
    });
  }

  function initServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(function(error) {
        console.warn('Service worker registration failed', error);
      });
    }
  }

  function init() {
    collectScreens();
    setupEvents();
    navigateTo('home', false);
    initServiceWorker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
