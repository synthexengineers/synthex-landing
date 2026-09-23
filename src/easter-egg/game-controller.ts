import { GameEngine } from './game-engine';
import { GameRenderer } from './game-renderer';

export interface GameElements {
  canvas: HTMLCanvasElement;
  hudScore: HTMLElement | null;
  hudHigh: HTMLElement | null;
  hudCombo: HTMLElement | null;
  hudBalls: HTMLElement | null;
  panicModal: HTMLElement | null;
  panicFinalScore: HTMLElement | null;
}

export interface GameControllerCallbacks {
  onExitToShell: () => void;
}

const STORAGE_KEY = 'synthex_breaker_record';

/**
 * Controlador de entrada y bucle para Lock-in Breaker.
 * Cumple con SRP al encapsular eventos, Pointer Lock y ciclo de animación.
 */
export class GameController {
  private elements: GameElements;
  private callbacks: GameControllerCallbacks;
  private engine: GameEngine | null = null;
  private renderer: GameRenderer | null = null;
  private animFrameId = 0;
  private lastFrameTime = 0;
  private isRunning = false;

  constructor(elements: GameElements, callbacks: GameControllerCallbacks) {
    this.elements = elements;
    this.callbacks = callbacks;
  }

  public getHighScore(): number {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? parseInt(raw, 10) || 0 : 0;
    } catch {
      return 0;
    }
  }

  public saveHighScore(score: number): void {
    try {
      const prev = this.getHighScore();
      if (score > prev) {
        localStorage.setItem(STORAGE_KEY, String(score));
      }
    } catch {
      // Ignorar fallos de cuota o cookies restringidas
    }
  }

  public exitPointerLock(): void {
    if (typeof document !== 'undefined' && document.pointerLockElement && document.exitPointerLock) {
      document.exitPointerLock();
    }
  }

  public start(initialBalls: number): void {
    const { canvas, hudHigh, panicModal } = this.elements;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Dimensionar Canvas al contenedor físico
    const rect = canvas.getBoundingClientRect();
    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    canvas.width = (rect.width || 640) * dpr;
    canvas.height = (rect.height || 420) * dpr;

    this.engine = new GameEngine({
      width: canvas.width,
      height: canvas.height,
      initialBalls,
    });

    this.renderer = new GameRenderer(ctx);

    if (hudHigh) {
      hudHigh.textContent = String(this.getHighScore()).padStart(6, '0');
    }

    if (panicModal) {
      panicModal.classList.add('hidden');
    }

    this.isRunning = true;
    this.cancelLoop();
    this.lastFrameTime = performance.now();
    this.loop(this.lastFrameTime);
  }

  public stop(): void {
    this.isRunning = false;
    this.exitPointerLock();
    this.cancelLoop();
  }

  public handlePointerMove(clientX: number): void {
    if (!this.engine) return;
    const rect = this.elements.canvas.getBoundingClientRect();
    if (!rect.width) return;
    const scaleX = this.elements.canvas.width / rect.width;
    const localX = (clientX - rect.left) * scaleX;
    this.engine.setPaddleX(localX);
  }

  public handlePointerLockMove(movementX: number): void {
    if (!this.engine) return;
    const rect = this.elements.canvas.getBoundingClientRect();
    if (!rect.width) return;
    const scaleX = this.elements.canvas.width / rect.width;
    const currentCenterX = this.engine.paddle.x + this.engine.paddle.width / 2;
    this.engine.setPaddleX(currentCenterX + movementX * scaleX);
  }

  public handleShoot(): void {
    if (this.engine && !this.engine.isGameOver) {
      this.engine.shootLaser();
    }
  }

  public handleKeyDown(e: KeyboardEvent): boolean {
    if (!this.engine || !this.isRunning) return false;

    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      this.engine.paddle.x = Math.max(0, this.engine.paddle.x - 24);
      return true;
    }
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      this.engine.paddle.x = Math.min(
        this.engine.width - this.engine.paddle.width,
        this.engine.paddle.x + 24
      );
      return true;
    }
    if (e.key === ' ' || e.code === 'Space') {
      e.preventDefault();
      if (this.engine.isGameOver) {
        this.start(1);
      } else {
        this.handleShoot();
      }
      return true;
    }
    if (e.key === 'Escape') {
      this.stop();
      this.callbacks.onExitToShell();
      return true;
    }

    return false;
  }

  private loop(now: number): void {
    if (!this.isRunning || !this.engine || !this.renderer) return;

    const deltaMs = Math.min(now - this.lastFrameTime, 32);
    this.lastFrameTime = now;

    this.engine.updatePhysics(deltaMs);
    this.renderer.render(this.engine);
    this.updateHud(this.engine);

    if (this.engine.isGameOver) {
      this.isRunning = false;
      this.exitPointerLock();
      this.saveHighScore(this.engine.score);

      const { panicModal, panicFinalScore } = this.elements;
      if (panicModal) {
        panicModal.classList.remove('hidden');
        if (panicFinalScore) {
          panicFinalScore.textContent = `${this.engine.score} pts`;
        }
      }
      return;
    }

    this.animFrameId = requestAnimationFrame((t) => this.loop(t));
  }

  private updateHud(engine: GameEngine): void {
    const { hudScore, hudCombo, hudBalls } = this.elements;
    if (hudScore) hudScore.textContent = String(engine.score).padStart(6, '0');
    if (hudCombo) hudCombo.textContent = `x${engine.combo}`;
    if (hudBalls) hudBalls.textContent = String(engine.balls.length);
  }

  private cancelLoop(): void {
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = 0;
    }
  }
}
