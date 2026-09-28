import { describe, it, expect, beforeEach } from 'vitest';
import { VirtualFilesystem, parseInitialBalls } from './vfs';

describe('VirtualFilesystem (VFS) & Security Sandboxing', () => {
  let vfs: VirtualFilesystem;

  beforeEach(() => {
    vfs = new VirtualFilesystem();
  });

  it('debe inicializar los archivos obligatorios del sistema', () => {
    expect(vfs.exists('/bin/break')).toBe(true);
    expect(vfs.exists('/.env')).toBe(true);
    expect(vfs.exists('/README.md')).toBe(true);
  });

  it('debe permitir lectura de /README.md y /.env para el usuario estándar', () => {
    const readme = vfs.readFile('/README.md', 'synthex');
    expect(readme.success).toBe(true);
    expect(readme.content).toContain('SYNTHEX INTERACTIVE TERMINAL');

    const env = vfs.readFile('/.env', 'synthex');
    expect(env.success).toBe(true);
    expect(env.content).toContain('SUDO_TOKEN_B64=c3ludGhleDIwMjY=');
  });

  it('debe denegar escritura en /bin/break a usuarios sin privilegios root (EPERM)', () => {
    const writeResult = vfs.writeFile('/bin/break', 'INITIAL_BALLS=50', 'synthex');
    expect(writeResult.success).toBe(false);
    expect(writeResult.error).toContain('EPERM');
  });

  it('debe permitir escritura en /bin/break al usuario root', () => {
    const writeResult = vfs.writeFile('/bin/break', 'INITIAL_BALLS=25', 'root');
    expect(writeResult.success).toBe(true);

    const readResult = vfs.readFile('/bin/break', 'synthex');
    expect(readResult.content).toBe('INITIAL_BALLS=25');
  });

  it('debe listar ficheros correctamente con y sin archivos ocultos', () => {
    const normalList = vfs.listFiles('/', false);
    expect(normalList.some((f) => f.name === 'bin')).toBe(true);
    expect(normalList.some((f) => f.name === 'README.md')).toBe(true);
    expect(normalList.some((f) => f.name === '.env')).toBe(false);

    const allList = vfs.listFiles('/', true);
    expect(allList.some((f) => f.name === '.env')).toBe(true);
  });
});

describe('Parche DoS: parseInitialBalls', () => {
  it('debe devolver 1 bola por defecto si no hay variable', () => {
    expect(parseInitialBalls('')).toBe(1);
    expect(parseInitialBalls('# Sin variables')).toBe(1);
  });

  it('debe parsear valores válidos dentro del rango 1-100', () => {
    expect(parseInitialBalls('INITIAL_BALLS=5')).toBe(5);
    expect(parseInitialBalls('INITIAL_BALLS=50')).toBe(50);
    expect(parseInitialBalls('INITIAL_BALLS=100')).toBe(100);
  });

  it('debe acotar estrictamente a 100 si el usuario introduce valores desmedidos (anti-DoS)', () => {
    expect(parseInitialBalls('INITIAL_BALLS=99999')).toBe(100);
    expect(parseInitialBalls('INITIAL_BALLS=150')).toBe(100);
  });

  it('debe acotar a mínimo 1 si el usuario introduce 0 o valores negativos', () => {
    expect(parseInitialBalls('INITIAL_BALLS=0')).toBe(1);
    expect(parseInitialBalls('INITIAL_BALLS=-10')).toBe(1);
    expect(parseInitialBalls('INITIAL_BALLS=invalido')).toBe(1);
  });
});
