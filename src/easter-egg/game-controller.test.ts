import { describe, it, expect, vi, beforeEach } from 'vitest';
import { GameController, type GameElements } from './game-controller';

describe('GameController', () => {
  let mockElements: GameElements;
  let exitMock: () => void;

  let mockStorage: Record<string, string> = {};

  beforeEach(() => {
    mockStorage = {};
    (globalThis as any).localStorage = {
      getItem: (key: string) => mockStorage[key] || null,
      setItem: (key: string, val: string) => {
        mockStorage[key] = val;
      },
      clear: () => {
        mockStorage = {};
      },
    };
    (globalThis as any).requestAnimationFrame = vi.fn().mockReturnValue(1);
    (globalThis as any).cancelAnimationFrame = vi.fn();
    exitMock = vi.fn();

    const canvas = {
      getContext: vi.fn().mockReturnValue({
        fillRect: vi.fn(),
        beginPath: vi.fn(),
        moveTo: vi.fn(),
        lineTo: vi.fn(),
        stroke: vi.fn(),
        fill: vi.fn(),
        fillText: vi.fn(),
        arc: vi.fn(),
        rect: vi.fn(),
        roundRect: vi.fn(),
      }),
      getBoundingClientRect: vi.fn().mockReturnValue({ left: 0, width: 640, height: 420 }),
      width: 640,
      height: 420,
    } as unknown as HTMLCanvasElement;

    mockElements = {
      canvas,
      hudScore: { textContent: '' } as HTMLElement,
      hudHigh: { textContent: '' } as HTMLElement,
      hudCombo: { textContent: '' } as HTMLElement,
      hudBalls: { textContent: '' } as HTMLElement,
      panicModal: { classList: { add: vi.fn(), remove: vi.fn() } } as unknown as HTMLElement,
      panicFinalScore: { textContent: '' } as HTMLElement,
    };
  });

  it('guarda y recupera high score de forma persistente', () => {
    const controller = new GameController(mockElements, { onExitToShell: exitMock });
    expect(controller.getHighScore()).toBe(0);

    controller.saveHighScore(1500);
    expect(controller.getHighScore()).toBe(1500);

    // No sobrescribe si la nueva puntuación es menor
    controller.saveHighScore(1200);
    expect(controller.getHighScore()).toBe(1500);
  });

  it('gestiona teclas de escape y llama al callback onExitToShell', () => {
    const controller = new GameController(mockElements, { onExitToShell: exitMock });
    controller.start(1);

    const event = { key: 'Escape', preventDefault: vi.fn(), stopPropagation: vi.fn() } as unknown as KeyboardEvent;
    const handled = controller.handleKeyDown(event);

    expect(handled).toBe(true);
    expect(exitMock).toHaveBeenCalled();
  });
});
