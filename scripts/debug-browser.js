/**
 * Coddle Browser Debug Script
 * Run this in your browser console to diagnose interaction issues
 * Copy the output and share it back for analysis
 */

(function() {
  console.log('🔍 Starting Coddle Debug Analysis...\n');
  
  const results = {
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    viewport: {
      width: window.innerWidth,
      height: window.innerHeight
    },
    issues: [],
    checks: {}
  };

  // 1. Check if Vue is loaded
  console.log('1️⃣ Checking Vue.js...');
  results.checks.vue = {
    loaded: typeof window.__VUE__ !== 'undefined' || typeof window.$nuxt !== 'undefined',
    nuxtApp: !!window.$nuxt,
    devtools: !!window.__VUE_DEVTOOLS_GLOBAL_HOOK__
  };
  
  if (!results.checks.vue.loaded) {
    results.issues.push('Vue/Nuxt app not detected');
  }

  // 2. Check for hydration issues
  console.log('2️⃣ Checking hydration...');
  const hydrationErrors = [];
  const originalError = console.error;
  console.error = (...args) => {
    const msg = args.join(' ');
    if (msg.includes('hydration') || msg.includes('mismatch')) {
      hydrationErrors.push(msg);
    }
    originalError.apply(console, args);
  };
  
  results.checks.hydration = {
    errors: hydrationErrors,
    hasErrors: hydrationErrors.length > 0
  };

  // 3. Check DOM elements
  console.log('3️⃣ Checking DOM elements...');
  const keyboard = document.querySelector('[class*="keyboard"]') || document.querySelector('.keyboard');
  const tiles = document.querySelectorAll('[class*="tile"]') || document.querySelectorAll('.tile');
  const board = document.querySelector('[class*="board"]') || document.querySelector('.board');
  const input = document.querySelector('input');
  
  results.checks.dom = {
    keyboard: {
      exists: !!keyboard,
      visible: keyboard ? window.getComputedStyle(keyboard).display !== 'none' : false,
      opacity: keyboard ? window.getComputedStyle(keyboard).opacity : 'N/A',
      pointerEvents: keyboard ? window.getComputedStyle(keyboard).pointerEvents : 'N/A',
      childCount: keyboard ? keyboard.children.length : 0
    },
    tiles: {
      count: tiles.length,
      visible: tiles.length > 0 ? window.getComputedStyle(tiles[0]).display !== 'none' : false
    },
    board: {
      exists: !!board,
      visible: board ? window.getComputedStyle(board).display !== 'none' : false
    },
    input: {
      exists: !!input,
      type: input ? input.type : 'N/A',
      focused: input === document.activeElement
    }
  };

  // 4. Check event listeners
  console.log('4️⃣ Checking event listeners...');
  const body = document.body;
  const hasKeydownListener = !!window.getEventListeners && 
    (window.getEventListeners(document).keydown?.length > 0 || 
     window.getEventListeners(window).keydown?.length > 0 ||
     window.getEventListeners(body).keydown?.length > 0);
  
  results.checks.events = {
    keydownOnDocument: hasKeydownListener,
    clickableElements: document.querySelectorAll('[onclick], button, [role="button"]').length,
    tabIndex: body.getAttribute('tabindex')
  };

  // 5. Check for overlays blocking interaction
  console.log('5️⃣ Checking for overlays...');
  const allElements = document.querySelectorAll('*');
  const overlays = [];
  allElements.forEach(el => {
    const style = window.getComputedStyle(el);
    if (style.position === 'fixed' || style.position === 'absolute') {
      const zIndex = parseInt(style.zIndex);
      if (zIndex > 100) {
        overlays.push({
          tag: el.tagName,
          class: el.className,
          zIndex: zIndex,
          pointerEvents: style.pointerEvents
        });
      }
    }
  });
  
  results.checks.overlays = {
    count: overlays.length,
    items: overlays.slice(0, 5) // Top 5
  };

  // 6. Check JavaScript errors
  console.log('6️⃣ Checking for errors...');
  const errors = [];
  window.addEventListener('error', (e) => {
    errors.push({
      message: e.message,
      filename: e.filename,
      lineno: e.lineno
    });
  });
  
  results.checks.errors = {
    collected: errors.length,
    items: errors
  };

  // 7. Test actual interaction
  console.log('7️⃣ Testing interaction...');
  let clickTestResult = 'not-tested';
  if (keyboard) {
    const button = keyboard.querySelector('button') || keyboard.querySelector('[class*="key"]');
    if (button) {
      let clicked = false;
      const handler = () => { clicked = true; };
      button.addEventListener('click', handler);
      button.click();
      clickTestResult = clicked ? 'SUCCESS' : 'FAILED';
      button.removeEventListener('click', handler);
    }
  }
  
  results.checks.interaction = {
    clickTest: clickTestResult,
    documentHasFocus: document.hasFocus(),
    activeElement: document.activeElement ? document.activeElement.tagName : 'none'
  };

  // 8. Check CSS loading
  console.log('8️⃣ Checking CSS...');
  const styles = Array.from(document.styleSheets);
  results.checks.css = {
    loaded: styles.length,
    hasMainCSS: styles.some(s => s.href && s.href.includes('main.css')),
    disabled: styles.filter(s => s.disabled).length
  };

  // 9. Vue component state (if accessible)
  console.log('9️⃣ Checking Vue state...');
  if (window.$nuxt) {
    try {
      const app = window.$nuxt.$root || window.$nuxt;
      results.checks.vueState = {
        isMounted: !!app._isMounted,
        hasError: !!app._error
      };
    } catch (e) {
      results.checks.vueState = { error: e.message };
    }
  }

  // 10. Check local storage
  console.log('🔟 Checking storage...');
  try {
    const stats = localStorage.getItem('coddle-stats');
    results.checks.storage = {
      accessible: true,
      hasStats: !!stats
    };
  } catch (e) {
    results.checks.storage = {
      accessible: false,
      error: e.message
    };
  }

  // Generate summary
  console.log('\n📊 ANALYSIS COMPLETE\n');
  console.log('='.repeat(60));
  console.log(JSON.stringify(results, null, 2));
  console.log('='.repeat(60));
  
  // Suggest fixes
  console.log('\n💡 SUGGESTED ACTIONS:\n');
  
  if (!results.checks.dom.keyboard.exists) {
    console.log('❌ Keyboard component not found in DOM');
  }
  if (!results.checks.vue.loaded) {
    console.log('❌ Vue/Nuxt not loaded - check console for errors');
  }
  if (results.checks.hydration.hasErrors) {
    console.log('❌ Hydration errors detected - SSR/Client mismatch');
  }
  if (results.checks.overlays.count > 0) {
    console.log('⚠️  High z-index overlays detected - may block clicks');
  }
  if (results.checks.interaction.clickTest === 'FAILED') {
    console.log('❌ Click simulation failed - event handlers not working');
  }
  
  // Copy to clipboard helper
  console.log('\n📋 Copy the JSON output above and share it for analysis');
  console.log('Or run: copy(JSON.stringify(' + 'window.coddleDebugResults' + '))');
  
  window.coddleDebugResults = results;
  
  return results;
})();
