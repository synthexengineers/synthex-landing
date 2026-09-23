import { describe, it, expect, vi } from 'vitest';
import { GameRenderer } from './game-renderer';
import { GameEngine } from './game-engine';

describe('GameRenderer', () => {
  function createMockContext(): CanvasRenderingContext2D {
    return {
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
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 1,
      font: '',
      textAlign: '',
      textBaseline: '',
      shadowColor: '',
      shadowBlur: 0,
    } as unknown as CanvasRenderingContext2D;
  }

  it('inicializa el renderizador y ejecuta el ciclo de renderizado', () => {
    const ctx = createMockContext();
    const renderer = new GameRenderer(ctx);
    const engine = new GameEngine({ width: 800, height: 600, initialBalls: 1 });

    renderer.render(engine);

    expect(ctx.fillRect).toHaveBeenCalledWith(0, 0, 800, 600);
    expect(ctx.beginPath).toHaveBeenCalled();
    expect(ctx.fill).toHaveBeenCalled();
  });

  it('soporta fallback de rect si roundRect no existe en el navegador', () => {
    const ctx = createMockContext();
    (ctx as any).roundRect = undefined;
    const renderer = new GameRenderer(ctx);
    const engine = new GameEngine({ width: 800, height: 600, initialBalls: 1 });

    expect(() => renderer.render(engine)).not.toThrow();
    expect(ctx.rect).toHaveBeenCalled();
  });
});
