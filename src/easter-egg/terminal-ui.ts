import { SynthexShell, escapeHtml } from './shell';
import { parseInitialBalls } from './vfs';
import { GameController } from './game-controller';

/**
 * Controlador de interfaz y orquestador para la terminal interactiva y editor Nano.
 * Cumple con SRP al desacoplar los eventos del DOM de la terminal del markup Astro.
 */
export function initInteractiveTerminal(): void {
  const shell = new SynthexShell();
  const vfs = shell.getVfs();

  const viewShell = document.getElementById('bm-view-shell');
  const viewNano = document.getElementById('bm-view-nano');
  const viewGame = document.getElementById('bm-view-game');

  const shellHistory = document.getElementById('bm-shell-history');
  const shellPrompt = document.getElementById('bm-shell-prompt');
  const shellInput = document.getElementById('bm-shell-input') as HTMLInputElement | null;

  const nanoTextarea = document.getElementById('nano-textarea') as HTMLTextAreaElement | null;
  const nanoStatusMsg = document.getElementById('nano-status-msg');
  const nanoBtnSaveTop = document.getElementById('nano-btn-save-top');
  const nanoBtnExitTop = document.getElementById('nano-btn-exit-top');

  const canvas = document.getElementById('lockin-breaker-canvas') as HTMLCanvasElement | null;
  const hudScore = document.getElementById('hud-score');
  const hudHigh = document.getElementById('hud-high');
  const hudCombo = document.getElementById('hud-combo');
  const hudBalls = document.getElementById('hud-balls');
  const btnQuitGame = document.getElementById('btn-quit-game');
  const panicModal = document.getElementById('kernel-panic-modal');
  const panicFinalScore = document.getElementById('panic-final-score');
  const btnPanicRestart = document.getElementById('btn-panic-restart');
  const btnPanicTerminal = document.getElementById('btn-panic-terminal');

  const btnClose = document.getElementById('bm-btn-close');

  const commandHistory: string[] = [];
  let historyIndex = -1;
  let currentView: 'SHELL' | 'NANO' | 'GAME' = 'SHELL';
  let gameController: GameController | null = null;

  if (canvas) {
    gameController = new GameController(
      { canvas, hudScore, hudHigh, hudCombo, hudBalls, panicModal, panicFinalScore },
      { onExitToShell: () => switchView('SHELL') }
    );
  }

  function emitCloseEvent() {
    gameController?.exitPointerLock();
    window.dispatchEvent(new CustomEvent('synthex:close-terminal'));
  }

  if (btnClose) btnClose.addEventListener('click', emitCloseEvent);

  function switchView(view: 'SHELL' | 'NANO' | 'GAME') {
    currentView = view;
    if (view !== 'GAME') {
      gameController?.stop();
    }

    viewShell?.classList.toggle('hidden', view !== 'SHELL');
    viewShell?.classList.toggle('flex', view === 'SHELL');
    viewNano?.classList.toggle('hidden', view !== 'NANO');
    viewNano?.classList.toggle('flex', view === 'NANO');
    viewGame?.classList.toggle('hidden', view !== 'GAME');
    viewGame?.classList.toggle('flex', view === 'GAME');

    if (view === 'SHELL') {
      if (shellInput) {
        shellInput.focus();
        shellInput.type = 'text';
      }
    } else if (view === 'NANO') {
      if (nanoTextarea) {
        const fileRes = vfs.readFile('/bin/break', shell.getUser());
        nanoTextarea.value = fileRes.content || '';
        nanoTextarea.focus();
      }
    } else if (view === 'GAME') {
      const breakFile = vfs.readFile('/bin/break', shell.getUser());
      const initialBalls = parseInitialBalls(breakFile.content || '');
      gameController?.start(initialBalls);
    }
  }

  function renderHistory() {
    if (!shellHistory) return;
    const lines = shell.getHistoryLines();
    shellHistory.innerHTML = lines
      .map((line) => {
        const escaped = escapeHtml(line);
        if (
          escaped.startsWith('synthex@terminal:~$') ||
          escaped.startsWith('root@terminal:~#')
        ) {
          return `<div class="text-brand-pistachio font-bold">${escaped}</div>`;
        }
        if (escaped.includes('[SIGKILL]') || escaped.includes('0.0%')) {
          return `<div class="text-brand-snow font-semibold">${escaped}</div>`;
        }
        if (escaped.includes('Error:') || escaped.includes('EPERM') || escaped.includes('incorrect')) {
          return `<div class="text-red-400 font-semibold">${escaped}</div>`;
        }
        return `<div>${escaped}</div>`;
      })
      .join('');

    if (viewShell) viewShell.scrollTop = viewShell.scrollHeight;
    if (shellPrompt) shellPrompt.textContent = shell.getPrompt();
  }

  viewShell?.addEventListener('click', () => {
    const selection = window.getSelection()?.toString();
    if (!selection && shellInput && currentView === 'SHELL') {
      shellInput.focus();
    }
  });

  const workspace = document.getElementById('interactive-terminal-workspace');
  workspace?.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      e.stopPropagation();
      if (currentView === 'SHELL' && shellInput) shellInput.focus();
    }
  });

  shellInput?.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'C' || e.key === 'c')) {
      e.preventDefault();
      e.stopPropagation();
      const selected = window.getSelection()?.toString();
      if (selected && navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(selected).catch(() => {});
      }
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'V' || e.key === 'v')) {
      e.preventDefault();
      e.stopPropagation();
      navigator.clipboard?.readText().then((clipText) => {
        if (!clipText || !shellInput) return;
        const start = shellInput.selectionStart ?? shellInput.value.length;
        const end = shellInput.selectionEnd ?? shellInput.value.length;
        shellInput.value = shellInput.value.substring(0, start) + clipText + shellInput.value.substring(end);
        shellInput.selectionStart = shellInput.selectionEnd = start + clipText.length;
      }).catch(() => {});
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      e.stopPropagation();
      const currentVal = shellInput.value;
      const auto = shell.autocomplete(currentVal);

      if (auto.candidates.length === 1) {
        shellInput.value = auto.completed;
      } else if (auto.candidates.length > 1) {
        if (auto.completed !== currentVal) {
          shellInput.value = auto.completed;
        } else {
          const promptText = shell.getPrompt();
          const candidateLine = auto.candidates.join('   ');
          shell.execute(`echo "${promptText}${currentVal}"`);
          shell.execute(`echo "${candidateLine}"`);
          renderHistory();
          shellInput.value = currentVal;
        }
      }
      return;
    }

    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && (e.key === 'c' || e.key === 'C')) {
      const selected = window.getSelection()?.toString();
      if (!selected) {
        e.preventDefault();
        e.stopPropagation();
        shell.execute(`echo "${shell.getPrompt()}${shellInput.value}^C"`);
        shellInput.value = '';
        renderHistory();
        return;
      }
    }

    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && (e.key === 'l' || e.key === 'L')) {
      e.preventDefault();
      e.stopPropagation();
      shell.execute('clear');
      renderHistory();
      return;
    }

    e.stopPropagation();

    if (e.key === 'Enter') {
      const cmd = shellInput.value;
      shellInput.value = '';

      if (cmd.trim()) {
        commandHistory.push(cmd);
        historyIndex = commandHistory.length;
      }

      const res = shell.execute(cmd);

      if (res.requestPassword) {
        shellInput.type = 'password';
        if (shellPrompt) shellPrompt.textContent = '[sudo] password: ';
      } else {
        shellInput.type = 'text';
      }

      renderHistory();

      if (res.action === 'CLEAR') {
        renderHistory();
      } else if (res.action === 'OPEN_NANO') {
        switchView('NANO');
      } else if (res.action === 'START_GAME') {
        switchView('GAME');
      } else if (res.action === 'EXIT') {
        emitCloseEvent();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        shellInput.value = commandHistory[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        shellInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        shellInput.value = '';
      }
    }
  });

  function saveNanoFile() {
    if (!nanoTextarea) return;
    const content = nanoTextarea.value;
    const writeRes = vfs.writeFile('/bin/break', content, shell.getUser());

    if (nanoStatusMsg) {
      nanoStatusMsg.classList.remove('hidden');
      if (writeRes.success) {
        const lineCount = content.split('\n').length;
        nanoStatusMsg.textContent = `[ ${lineCount} líneas escritas en /bin/break ]`;
        nanoStatusMsg.className = 'text-[11px] text-brand-pistachio font-bold py-1';
      } else {
        nanoStatusMsg.textContent = writeRes.error || '[ Error al escribir archivo ]';
        nanoStatusMsg.className = 'text-[11px] text-red-400 font-bold py-1';
      }
      setTimeout(() => nanoStatusMsg?.classList.add('hidden'), 3000);
    }
  }

  nanoBtnSaveTop?.addEventListener('click', saveNanoFile);
  nanoBtnExitTop?.addEventListener('click', () => switchView('SHELL'));

  nanoTextarea?.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'o' || e.key === 'O')) {
      e.preventDefault();
      saveNanoFile();
    } else if ((e.ctrlKey || e.metaKey) && (e.key === 'x' || e.key === 'X')) {
      e.preventDefault();
      switchView('SHELL');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const start = nanoTextarea.selectionStart;
      const end = nanoTextarea.selectionEnd;
      nanoTextarea.value = nanoTextarea.value.substring(0, start) + '  ' + nanoTextarea.value.substring(end);
      nanoTextarea.selectionStart = nanoTextarea.selectionEnd = start + 2;
    }
  });

  if (canvas && gameController) {
    canvas.addEventListener('mousemove', (e) => {
      if (document.pointerLockElement === canvas) {
        gameController?.handlePointerLockMove(e.movementX);
      } else {
        gameController?.handlePointerMove(e.clientX);
      }
    });

    canvas.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) gameController?.handlePointerMove(e.touches[0].clientX);
    }, { passive: true });

    canvas.addEventListener('click', () => {
      if (currentView === 'GAME') {
        if (document.pointerLockElement !== canvas && canvas.requestPointerLock) {
          canvas.requestPointerLock();
        }
        gameController?.handleShoot();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'c' || e.key === 'C' || e.code === 'KeyC')) {
      if (currentView === 'SHELL') {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const sel = window.getSelection()?.toString();
        if (sel && navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(sel).catch(() => {});
        }
      }
    }
  }, { capture: true });

  window.addEventListener('keydown', (e) => {
    if (currentView === 'GAME' && gameController) {
      gameController.handleKeyDown(e);
    } else if (e.key === 'Escape') {
      emitCloseEvent();
    }
  });

  btnQuitGame?.addEventListener('click', () => switchView('SHELL'));

  btnPanicRestart?.addEventListener('click', () => {
    if (canvas?.requestPointerLock) canvas.requestPointerLock();
    const breakFile = vfs.readFile('/bin/break', shell.getUser());
    const initialBalls = parseInitialBalls(breakFile.content || '');
    gameController?.start(initialBalls);
  });

  btnPanicTerminal?.addEventListener('click', () => switchView('SHELL'));

  window.addEventListener('synthex:open-terminal', () => {
    switchView('SHELL');
    setTimeout(() => shellInput?.focus(), 300);
  });
}
