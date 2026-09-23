import type { GameEngine } from './game-engine';

/**
 * Renderizador 2D dedicado para el minijuego Lock-in Breaker.
 * Cumple con SRP al desacoplar el dibujo en Canvas 2D de la física del motor
 * y de los eventos del DOM de la terminal.
 */
export class GameRenderer {
  private ctx: CanvasRenderingContext2D;

  constructor(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx;
  }

  public render(engine: GameEngine): void {
    const ctx = this.ctx;
    const width = engine.width;
    const height = engine.height;

    // Limpiar pantalla con fondo carbón profundo
    ctx.fillStyle = '#0D0F0D';
    ctx.fillRect(0, 0, width, height);

    // Retícula de fondo sutil
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    const gridSpacing = 32;

    for (let x = 0; x < width; x += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    for (let y = 0; y < height; y += gridSpacing) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Dibujar Bloques
    for (const b of engine.bricks) {
      if (b.destroyed) continue;

      ctx.fillStyle = b.color;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(b.x, b.y, b.width, b.height, 4);
      } else {
        ctx.rect(b.x, b.y, b.width, b.height);
      }
      ctx.fill();

      // Etiqueta de bloque
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.font = 'bold 9px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.label, b.x + b.width / 2, b.y + b.height / 2);
    }

    // Dibujar Power-ups
    for (const p of engine.powerups) {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(p.x, p.y, p.width, p.height, 4);
      } else {
        ctx.rect(p.x, p.y, p.width, p.height);
      }
      ctx.fill();

      ctx.fillStyle = '#111111';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.type, p.x + p.width / 2, p.y + p.height / 2);
    }

    // Dibujar Lásers
    ctx.fillStyle = '#F43F5E';
    for (const l of engine.lasers) {
      ctx.fillRect(l.x - 1.5, l.y, 3, 10);
    }

    // Dibujar Pala (Pistacho Pastel Canónico con resplandor)
    ctx.fillStyle = '#E0F9B5';
    ctx.shadowColor = 'rgba(224, 249, 181, 0.4)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(engine.paddle.x, engine.paddle.y, engine.paddle.width, engine.paddle.height, 6);
    } else {
      ctx.rect(engine.paddle.x, engine.paddle.y, engine.paddle.width, engine.paddle.height);
    }
    ctx.fill();
    ctx.shadowBlur = 0; // Reset

    // Dibujar Bolas
    for (const ball of engine.balls) {
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(224, 249, 181, 0.8)';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }
}
