import { describe, it, expect, beforeEach } from 'vitest';
import { SynthexShell, escapeHtml, tokenizeCommand } from './shell';

describe('Sanitización XSS y Tokenizer Seguro', () => {
  it('debe escapar caracteres peligrosos para neutralizar XSS', () => {
    const malicious = '<script>alert("xss")</script> & "quotes" \'single\'';
    const escaped = escapeHtml(malicious);
    expect(escaped).not.toContain('<script>');
    expect(escaped).toContain('&lt;script&gt;');
    expect(escaped).toContain('&amp;');
    expect(escaped).toContain('&quot;');
    expect(escaped).toContain('&#39;');
  });

  it('debe tokenizar comandos respetando comillas sin eval()', () => {
    expect(tokenizeCommand('kill "vendor_lockin.daemon"')).toEqual(['kill', 'vendor_lockin.daemon']);
    expect(tokenizeCommand('base64 -d c3ludGhleDIwMjY=')).toEqual(['base64', '-d', 'c3ludGhleDIwMjY=']);
    expect(tokenizeCommand("echo 'hola mundo' test")).toEqual(['echo', 'hola mundo', 'test']);
  });
});

describe('SynthexShell State Machine & Commands', () => {
  let shell: SynthexShell;

  beforeEach(() => {
    shell = new SynthexShell();
  });

  it('debe iniciar con el usuario synthex y prompt estándar', () => {
    expect(shell.getUser()).toBe('synthex');
    expect(shell.getPrompt()).toBe('synthex@bare-metal:~$ ');
  });

  it('debe responder al comando help con catálogo de comandos sin revelar claves secretas', () => {
    const res = shell.execute('help');
    expect(res.output).toContain('Comandos disponibles:');
    expect(res.output).toContain('status');
    expect(res.output).toContain('break');
    expect(res.output).toContain('sudo');
    expect(res.output).not.toContain('synthex2026');
  });

  it('debe bloquear el comando break si existen procesos activos en memoria', () => {
    const res = shell.execute('break');
    expect(res.action).toBeUndefined();
    expect(res.output).toContain('memoria insuficiente');
    expect(res.output).toContain('status');
    expect(res.output).toContain('kill');
  });

  it('debe permitir ejecutar break con éxito tras liberar la memoria con kill all', () => {
    shell.execute('kill all');
    const res = shell.execute('break');
    expect(res.action).toBe('START_GAME');
    expect(res.output).toContain('Lock-in Breaker');
  });

  it('debe listar procesos con status y permitir purgarlos con kill', () => {
    const statusBefore = shell.execute('status');
    expect(statusBefore.output).toContain('vendor_lockin.daemon');

    const killRes = shell.execute('kill all');
    expect(killRes.output).toContain('0.0%');

    const statusAfter = shell.execute('status');
    expect(statusAfter.output).toContain('0 procesos');
  });

  it('debe mostrar el manual con la pista hacia /bin/break con man break', () => {
    const manRes = shell.execute('man break');
    expect(manRes.output).toContain('LOCKIN-BREAKER(1)');
    expect(manRes.output).toContain('/bin/break');
  });

  it('debe decodificar Base64 correctamente', () => {
    const b64Res = shell.execute('base64 -d c3ludGhleDIwMjY=');
    expect(b64Res.output.trim()).toBe('synthex2026');
  });

  it('debe gestionar el desafío sudo con clave correcta y elevar a root', () => {
    const promptPass = shell.execute('sudo nano /bin/break');
    expect(promptPass.requestPassword).toBe(true);
    expect(promptPass.output).toContain('[sudo] password for synthex:');

    // Introducir contraseña correcta
    const authRes = shell.providePassword('synthex2026');
    expect(authRes.success).toBe(true);
    expect(shell.getUser()).toBe('root');
    expect(shell.getPrompt()).toBe('root@bare-metal:~# ');
    // Tras autenticarse, si el comando era nano, debe abrir el editor
    expect(authRes.action).toBe('OPEN_NANO');
  });

  it('debe rechazar contraseña incorrecta en sudo', () => {
    shell.execute('sudo su');
    const authRes = shell.providePassword('password_erronea');
    expect(authRes.success).toBe(false);
    expect(shell.getUser()).toBe('synthex');
    expect(authRes.output).toContain('incorrect');
  });

  it('debe limitar el buffer histórico a un máximo de 60 líneas (anti-DoS)', () => {
    for (let i = 0; i < 80; i++) {
      shell.execute(`echo linea_${i}`);
    }
    expect(shell.getHistoryLines().length).toBeLessThanOrEqual(60);
  });

  describe('Autocompletado con Tab (Estilo Linux)', () => {
    it('debe autocompletar un comando único con espacio final', () => {
      const res = shell.autocomplete('he');
      expect(res.completed).toBe('help ');
      expect(res.candidates).toEqual(['help']);
    });

    it('debe autocompletar break con br', () => {
      const res = shell.autocomplete('br');
      expect(res.completed).toBe('break ');
      expect(res.candidates).toEqual(['break']);
    });

    it('debe devolver candidatos múltiples y el prefijo común para coincidencias parciales', () => {
      const res = shell.autocomplete('s');
      expect(res.candidates).toContain('status');
      expect(res.candidates).toContain('sudo');
      expect(res.hasMultiple).toBe(true);
      expect(res.completed.startsWith('s')).toBe(true);
    });

    it('debe autocompletar argumentos de ficheros para cat y nano', () => {
      const resCat = shell.autocomplete('cat R');
      expect(resCat.completed).toBe('cat README.md');

      const resDir = shell.autocomplete('ls /b');
      expect(resDir.completed).toBe('ls /bin/');

      const resNano = shell.autocomplete('nano /bin/b');
      expect(resNano.completed).toBe('nano /bin/break');
    });

    it('debe autocompletar procesos para kill', () => {
      const resKill = shell.autocomplete('kill ven');
      expect(resKill.completed).toBe('kill vendor_lockin.daemon');
    });
  });
});
