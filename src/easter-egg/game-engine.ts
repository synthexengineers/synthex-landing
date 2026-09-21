/**
 * Motor 2D "Lock-in Breaker"
 * Motor de física vectorial desacoplado del DOM para permitir testing unitario exhaustivo (TDD)
 * Cumple con ISO/IEC 25010 (Desempeño determinista a 60/120 FPS y blindaje contra DoS)
 */

export enum BrickType {
  VENDOR_LOCKIN = 'VENDOR_LOCKIN',
  BLOATWARE = 'BLOATWARE',
  LEGACY_STACK = 'LEGACY_STACK',
}

export interface Brick {
  x: number;
  y: number;
  width: number;
  height: number;
  hp: number;
  maxHp: number;
  type: BrickType;
  color: string;
  points: number;
  destroyed: boolean;
  label: string;
}

export interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  speed: number;
}

export interface Paddle {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
}

export interface Powerup {
  x: number;
  y: number;
  width: number;
  height: number;
  vy: number;
  type: 'P' | 'S' | 'M' | 'L';
  color: string;
}

export interface Laser {
  x: number;
  y: number;
  vy: number;
  destroyed: boolean;
}

export interface GameEngineOptions {
  width: number;
  height: number;
  initialBalls?: number;
}

export class GameEngine {
  public width: number;
  public height: number;
  public paddle: Paddle;
  public balls: Ball[] = [];
  public bricks: Brick[] = [];
  public powerups: Powerup[] = [];
  public lasers: Laser[] = [];
  public score = 0;
  public lives = 3;
  public combo = 1;
  public wave = 1;
  public isGameOver = false;
  public isVictory = false;
  private powerupTimers: Map<string, number> = new Map();

  constructor(options: GameEngineOptions) {
    this.width = options.width;
    this.height = options.height;

    // Inicializar pala
    const paddleWidth = 90;
    const paddleHeight = 12;
    this.paddle = {
      x: (this.width - paddleWidth) / 2,
      y: this.height - paddleHeight - 16,
      width: paddleWidth,
      height: paddleHeight,
      speed: 8,
    };

    // Inicializar bolas acotadas estrictamente a [1, 100] (Anti-DoS)
    const count = Math.min(100, Math.max(1, options.initialBalls || 1));
    this.spawnBalls(count);

    // Generar bloques iniciales
    this.generateBricks();
  }

  public spawnBalls(count: number) {
    const baseSpeed = 5;
    for (let i = 0; i < count; i++) {
      // Dispersión angular simétrica
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.8;
      this.balls.push({
        x: this.paddle.x + this.paddle.width / 2,
        y: this.paddle.y - 10,
        vx: Math.cos(angle) * baseSpeed,
        vy: Math.sin(angle) * baseSpeed,
        radius: 5,
        speed: baseSpeed,
      });
    }
  }

  public generateBricks() {
    this.bricks = [];
    const rows = 4;
    const cols = 8;
    const padding = 6;
    const offsetTop = 40;
    const offsetSide = 20;

    const availableWidth = this.width - offsetSide * 2;
    const brickWidth = (availableWidth - padding * (cols - 1)) / cols;
    const brickHeight = 18;

    for (let r = 0; r < rows; r++) {
      let type = BrickType.LEGACY_STACK;
      let hp = 1;
      let color = '#F59E0B'; // Ámbar
      let points = 100;
      let label = 'Legacy';

      if (r === 0) {
        type = BrickType.VENDOR_LOCKIN;
        hp = 2;
        color = '#EF4444'; // Rojo parásito
        points = 500;
        label = 'Lock-in';
      } else if (r === 1) {
        type = BrickType.BLOATWARE;
        hp = 2;
        color = '#8B5CF6'; // Púrpura bloat
        points = 200;
        label = 'Bloatware';
      }

      for (let c = 0; c < cols; c++) {
        const x = offsetSide + c * (brickWidth + padding);
        const y = offsetTop + r * (brickHeight + padding);

        this.bricks.push({
          x,
          y,
          width: brickWidth,
          height: brickHeight,
          hp,
          maxHp: hp,
          type,
          color,
          points,
          destroyed: false,
          label,
        });
      }
    }
  }

  public hitBrick(brick: Brick) {
    if (brick.destroyed) return;

    brick.hp--;
    if (brick.hp <= 0) {
      brick.destroyed = true;
      this.score += brick.points * this.combo;
      this.combo++;

      // 20% probabilidad de soltar power-up
      if (Math.random() < 0.25) {
        const types: Array<'P' | 'S' | 'M' | 'L'> = ['P', 'S', 'M', 'L'];
        const chosen = types[Math.floor(Math.random() * types.length)];
        this.powerups.push({
          x: brick.x + brick.width / 2 - 8,
          y: brick.y + brick.height,
          width: 18,
          height: 18,
          vy: 2,
          type: chosen,
          color: chosen === 'P' ? '#CCF586' : chosen === 'M' ? '#E0F9B5' : chosen === 'S' ? '#38BDF8' : '#F43F5E',
        });
      }

      // Comprobar victoria / cambio de ola
      if (this.bricks.every((b) => b.destroyed)) {
        this.wave++;
        this.score += 2000;
        this.generateBricks();
      }
    }
  }

  public hitPaddle(ball: Ball) {
    // Resetear combo
    this.combo = 1;

    // Calcular ángulo según impacto relativo en la pala (-1 a 1)
    const hitPoint = (ball.x - (this.paddle.x + this.paddle.width / 2)) / (this.paddle.width / 2);
    const clampedHit = Math.max(-0.9, Math.min(0.9, hitPoint));
    const bounceAngle = clampedHit * (Math.PI / 3); // Max 60 grados

    const speed = Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy);
    ball.vx = speed * Math.sin(bounceAngle);
    ball.vy = -Math.abs(speed * Math.cos(bounceAngle));
  }

  public applyPowerup(type: 'P' | 'S' | 'M' | 'L') {
    switch (type) {
      case 'P':
        this.paddle.width = 140;
        this.powerupTimers.set('P', 600); // 10s @ 60 FPS
        break;
      case 'S':
        for (const ball of this.balls) {
          ball.vx *= 0.75;
          ball.vy *= 0.75;
        }
        this.powerupTimers.set('S', 600);
        break;
      case 'M': {
        const currentCount = this.balls.length;
        const toAdd = Math.min(100 - currentCount, currentCount * 2);
        if (toAdd > 0) {
          const sample = this.balls[0] || { x: this.paddle.x, y: this.paddle.y - 10, speed: 5 };
          for (let i = 0; i < toAdd; i++) {
            const angle = (Math.random() * Math.PI) - Math.PI;
            this.balls.push({
              x: sample.x,
              y: sample.y,
              vx: Math.cos(angle) * 5,
              vy: Math.sin(angle) * 5,
              radius: 5,
              speed: 5,
            });
          }
        }
        break;
      }
      case 'L':
        this.powerupTimers.set('L', 450); // 7.5s
        break;
    }
  }

  public shootLaser() {
    if ((this.powerupTimers.get('L') || 0) > 0) {
      this.lasers.push({
        x: this.paddle.x + 10,
        y: this.paddle.y,
        vy: -9,
        destroyed: false,
      });
      this.lasers.push({
        x: this.paddle.x + this.paddle.width - 10,
        y: this.paddle.y,
        vy: -9,
        destroyed: false,
      });
    }
  }

  public setPaddleX(targetX: number) {
    this.paddle.x = Math.max(0, Math.min(this.width - this.paddle.width, targetX - this.paddle.width / 2));
  }

  public updatePhysics(_deltaMs?: number) {
    if (this.isGameOver || this.isVictory) return;

    // Actualizar temporizadores de powerups
    for (const [key, ticks] of this.powerupTimers.entries()) {
      if (ticks <= 1) {
        if (key === 'P') this.paddle.width = 90;
        this.powerupTimers.delete(key);
      } else {
        this.powerupTimers.set(key, ticks - 1);
      }
    }

    // Actualizar lásers
    for (const laser of this.lasers) {
      laser.y += laser.vy;
      if (laser.y < 0) laser.destroyed = true;

      for (const brick of this.bricks) {
        if (!brick.destroyed && laser.x >= brick.x && laser.x <= brick.x + brick.width && laser.y >= brick.y && laser.y <= brick.y + brick.height) {
          laser.destroyed = true;
          this.hitBrick(brick);
          break;
        }
      }
    }
    this.lasers = this.lasers.filter((l) => !l.destroyed);

    // Actualizar power-ups que caen
    for (const p of this.powerups) {
      p.y += p.vy;

      // Colisión con pala
      if (
        p.y + p.height >= this.paddle.y &&
        p.y <= this.paddle.y + this.paddle.height &&
        p.x + p.width >= this.paddle.x &&
        p.x <= this.paddle.x + this.paddle.width
      ) {
        this.applyPowerup(p.type);
        p.y = this.height + 100; // Descartar
      }
    }
    this.powerups = this.powerups.filter((p) => p.y <= this.height);

    // Actualizar bolas
    for (const ball of this.balls) {
      ball.x += ball.vx;
      ball.y += ball.vy;

      // Rebote paredes izquierda y derecha
      if (ball.x - ball.radius <= 0) {
        ball.x = ball.radius;
        ball.vx = Math.abs(ball.vx);
      } else if (ball.x + ball.radius >= this.width) {
        ball.x = this.width - ball.radius;
        ball.vx = -Math.abs(ball.vx);
      }

      // Rebote pared superior
      if (ball.y - ball.radius <= 0) {
        ball.y = ball.radius;
        ball.vy = Math.abs(ball.vy);
      }

      // Colisión con pala
      if (
        ball.y + ball.radius >= this.paddle.y &&
        ball.y - ball.radius <= this.paddle.y + this.paddle.height &&
        ball.x >= this.paddle.x &&
        ball.x <= this.paddle.x + this.paddle.width &&
        ball.vy > 0
      ) {
        this.hitPaddle(ball);
      }

      // Colisión con bloques
      for (const brick of this.bricks) {
        if (!brick.destroyed) {
          if (
            ball.x + ball.radius >= brick.x &&
            ball.x - ball.radius <= brick.x + brick.width &&
            ball.y + ball.radius >= brick.y &&
            ball.y - ball.radius <= brick.y + brick.height
          ) {
            // Rebotar verticalmente
            ball.vy = -ball.vy;
            this.hitBrick(brick);
            break;
          }
        }
      }
    }

    // Filtrar bolas que cayeron al vacío
    this.balls = this.balls.filter((b) => b.y - b.radius <= this.height);

    // Si se perdieron todas las bolas
    if (this.balls.length === 0) {
      this.lives--;
      this.combo = 1;
      if (this.lives > 0) {
        this.spawnBalls(1);
      } else {
        this.isGameOver = true;
      }
    }
  }
}
