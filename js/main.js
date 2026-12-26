/* ==========================================================================
   Main Entry Point — André Lukas Portfolio (Apple HIG Web System)
   ========================================================================== */

import { initNav } from './nav.js';
import { initMotion, revealElementSubtree } from './motion.js';
import { initCasesModal } from './cases-modal.js';

function runSafely(name, fn) {
  try {
    fn();
  } catch (error) {
    console.warn(`[portfolio:${name}]`, error);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  runSafely('nav', () =>
    initNav({
      onAnchorJump: (targetEl) => revealElementSubtree(targetEl),
    })
  );
  runSafely('cases-modal', initCasesModal);
  runSafely('motion', initMotion);
});
