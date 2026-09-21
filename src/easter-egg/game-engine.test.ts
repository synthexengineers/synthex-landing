import { describe, it, expect, beforeEach } from 'vitest';
import { GameEngine, BrickType } from './game-engine';

describe('Lock-in Breaker Game Engine Physics & State', () => {
  let engine: GameEngine;

  beforeEach(() => {
    engine = new GameEngine({
      width: 600,
      height: 400,
      initialBalls: 1,
    });
  });

  it('debe inicializar el estado del juego con parámetros por defecto', () => {
    expect(engine.balls.length).toBe(1);
    expect(engine.lives).toBe(3);
    expect(engine.score).toBe(0);
    expect(engine.combo).toBe(1);
    expect(engine.isGameOver).toBe(false);
  });

  it('debe acotar la cantidad de bolas iniciales entre 1 y 100', () => {
    const hackedEngine = new GameEngine({
      width: 600,
      height: 400,
      initialBalls: 250,
    });
    expect(hackedEngine.balls.length).toBe(100);

    const minEngine = new GameEngine({
      width: 600,
      height: 400,
      initialBalls: 0,
    });
    expect(minEngine.balls.length).toBe(1);
  });

  it('debe generar filas de bloques con tipos Vendor Lock-in, Bloatware y Legacy Stack', () => {
    expect(engine.bricks.length).toBeGreaterThan(0);
    const hasLockin = engine.bricks.some((b) => b.type === BrickType.VENDOR_LOCKIN);
    const hasBloatware = engine.bricks.some((b) => b.type === BrickType.BLOATWARE);
    const hasLegacy = engine.bricks.some((b) => b.type === BrickType.LEGACY_STACK);

    expect(hasLockin).toBe(true);
    expect(hasBloatware).toBe(true);
    expect(hasLegacy).toBe(true);
  });

  it('debe romper bloques y sumar puntuación con combo', () => {
    const brick = engine.bricks[0];
    const initialScore = engine.score;
    const initialHp = brick.hp;

    engine.hitBrick(brick);
    if (initialHp > 1) {
      expect(brick.hp).toBe(initialHp - 1);
    } else {
      expect(brick.destroyed).toBe(true);
      expect(engine.score).toBeGreaterThan(initialScore);
      expect(engine.combo).toBeGreaterThan(1);
    }
  });

  it('debe resetear el combo al impactar la pala', () => {
    engine.combo = 5;
    engine.hitPaddle(engine.balls[0]);
    expect(engine.combo).toBe(1);
  });

  it('debe activar power-ups correctamente', () => {
    // Power-up P: Paddle Expander
    const normalWidth = engine.paddle.width;
    engine.applyPowerup('P');
    expect(engine.paddle.width).toBeGreaterThan(normalWidth);

    // Power-up M: Multiball
    const prevBalls = engine.balls.length;
    engine.applyPowerup('M');
    expect(engine.balls.length).toBe(prevBalls * 3);
  });

  it('debe perder una vida cuando todas las bolas caen al fondo', () => {
    engine.balls = []; // Todas caen
    engine.updatePhysics(16); // 1 tick
    expect(engine.lives).toBe(2);
    expect(engine.balls.length).toBe(1); // Respawn de 1 bola si quedan vidas
  });

  it('debe declarar Game Over cuando se agotan todas las vidas', () => {
    engine.lives = 1;
    engine.balls = [];
    engine.updatePhysics(16);
    expect(engine.lives).toBe(0);
    expect(engine.isGameOver).toBe(true);
  });
});
