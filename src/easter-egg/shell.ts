/**
 * Synthex Interactive Terminal Engine
 * Autómata determinista y analizador léxico seguro sin eval() ni Function()
 * Cumple con ISO/IEC 27001 / 27002 (Cero inyección de código, sanitización XSS sistemática)
 */

import { VirtualFilesystem } from './vfs';

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function tokenizeCommand(input: string): string[] {
  const trimmed = input.trim();
  if (!trimmed) return [];

  const tokens: string[] = [];
  let current = '';
  let inQuotes = false;
  let quoteChar = '';

  for (let i = 0; i < trimmed.length; i++) {
    const char = trimmed[i];

    if ((char === '"' || char === "'") && (!inQuotes || char === quoteChar)) {
      inQuotes = !inQuotes;
      quoteChar = inQuotes ? char : '';
      continue;
    }

    if (char === ' ' && !inQuotes) {
      if (current.length > 0) {
        tokens.push(current);
        current = '';
      }
    } else {
      current += char;
    }
  }

  if (current.length > 0) {
    tokens.push(current);
  }

  return tokens;
}

export interface ShellProcess {
  pid: number;
  user: string;
  cpu: number;
  mem: number;
  name: string;
  status: string;
}

export interface ShellResult {
  output: string;
  requestPassword?: boolean;
  action?: 'CLEAR' | 'OPEN_NANO' | 'START_GAME' | 'EXIT';
  editFile?: string;
  success?: boolean;
}

export interface AutocompleteResult {
  completed: string;
  candidates: string[];
  hasMultiple: boolean;
}

function findLongestCommonPrefix(strings: string[]): string {
  if (strings.length === 0) return '';
  let prefix = strings[0];
  for (let i = 1; i < strings.length; i++) {
    while (!strings[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (prefix === '') return '';
    }
  }
  return prefix;
}

export class SynthexShell {
  private user: 'synthex' | 'root' = 'synthex';
  private vfs: VirtualFilesystem;
  private historyLines: string[] = [];
  private isAwaitingPassword = false;
  private pendingSudoCommand: string | null = null;
  private processes: ShellProcess[] = [];
  private maxHistory = 60;

  constructor(vfs?: VirtualFilesystem) {
    this.vfs = vfs || new VirtualFilesystem();
    this.initProcesses();
  }

  private initProcesses() {
    this.processes = [
      { pid: 101, user: 'legacy', cpu: 24.2, mem: 38.5, name: 'vendor_lockin.daemon', status: 'BLOQUEANTE' },
      { pid: 102, user: 'bloat', cpu: 41.0, mem: 45.2, name: 'bloatware_framework.so', status: 'RESIDUAL' },
      { pid: 103, user: 'legacy', cpu: 18.5, mem: 12.1, name: 'legacy_runtime.bin', status: 'OBSOLETO' },
    ];
  }

  public getUser(): 'synthex' | 'root' {
    return this.user;
  }

  public getVfs(): VirtualFilesystem {
    return this.vfs;
  }

  public getPrompt(): string {
    return this.user === 'root' ? 'root@terminal:~# ' : 'synthex@terminal:~$ ';
  }

  public getHistoryLines(): string[] {
    return this.historyLines;
  }

  private addOutput(text: string) {
    const lines = text.split('\n');
    for (const line of lines) {
      this.historyLines.push(line);
      if (this.historyLines.length > this.maxHistory) {
        this.historyLines.shift();
      }
    }
  }

  public providePassword(password: string): ShellResult {
    this.isAwaitingPassword = false;
    const targetCmd = this.pendingSudoCommand;
    this.pendingSudoCommand = null;

    if (password === 'synthex2026') {
      this.user = 'root';
      const welcome = `[sudo] Autenticación completada. Sesión elevada a superusuario (root).`;
      this.addOutput(welcome);

      if (targetCmd && targetCmd.trim()) {
        const subRes = this.executeInternal(targetCmd);
        return {
          ...subRes,
          success: true,
        };
      }

      return {
        success: true,
        output: welcome,
      };
    }

    const errorMsg = `sudo: 1 incorrect password attempt`;
    this.addOutput(errorMsg);
    return {
      success: false,
      output: errorMsg,
    };
  }

  public execute(rawInput: string): ShellResult {
    if (this.isAwaitingPassword) {
      return this.providePassword(rawInput);
    }

    const trimmed = rawInput.trim();
    if (!trimmed) {
      return { output: '' };
    }

    // Registrar línea tecleada en el historial
    this.addOutput(`${this.getPrompt()}${trimmed}`);

    return this.executeInternal(trimmed);
  }

  private executeInternal(cmdLine: string): ShellResult {
    const tokens = tokenizeCommand(cmdLine);
    if (tokens.length === 0) return { output: '' };

    const command = tokens[0].toLowerCase();
    const args = tokens.slice(1);

    switch (command) {
      case 'help': {
        const out = `Synthex Interactive Shell v1.0.4-release (x86_64-linux)
Comandos disponibles:
  help            - Muestra este catálogo de comandos del sistema
  clear           - Limpia el buffer visual de la terminal
  status          - Muestra procesos activos y uso de memoria
  kill <proceso>  - Envía señal para terminar procesos ('kill all')
  ls [-la]        - Lista los ficheros del directorio actual
  cat <fichero>   - Muestra el contenido de un fichero
  man break       - Muestra el manual de Lock-in Breaker
  base64 [-d] <s> - Codifica o decodifica cadenas en Base64
  sudo <comando>  - Ejecuta un comando con privilegios de superusuario
  nano <fichero>  - Abre el editor interactivo de ficheros
  break           - Inicia el entorno de pruebas Lock-in Breaker
  exit            - Cierra la consola y regresa al Bento de Synthex`;
        this.addOutput(out);
        return { output: out };
      }

      case 'clear': {
        this.historyLines = [];
        return { output: '', action: 'CLEAR' };
      }

      case 'status': {
        if (this.processes.length === 0) {
          const cleanOut = `[TELEMETRÍA ÓPTIMA] 0 procesos parásitos detectados.
Memoria residual en 0.0%. Entorno en ejecución determinista de alta precisión.`;
          this.addOutput(cleanOut);
          return { output: cleanOut };
        }

        let table = `PID   USUARIO   CPU%   MEM%   PROCESO                 ESTADO\n`;
        let totalMem = 0;
        for (const p of this.processes) {
          totalMem += p.mem;
          const pidStr = p.pid.toString().padEnd(6);
          const userStr = p.user.padEnd(10);
          const cpuStr = `${p.cpu.toFixed(1)}%`.padEnd(7);
          const memStr = `${p.mem.toFixed(1)}%`.padEnd(7);
          const nameStr = p.name.padEnd(24);
          table += `${pidStr}${userStr}${cpuStr}${memStr}${nameStr}${p.status}\n`;
        }
        table += `------------------------------------------------------------\n`;
        table += `Uso total de memoria residual: ${totalMem.toFixed(1)}% | Telemetría: NO ÓPTIMA\n`;
        table += `Ejecuta 'kill <proceso>' o 'kill all' para purgar la memoria.`;
        this.addOutput(table);
        return { output: table };
      }

      case 'kill': {
        if (args.length === 0) {
          const err = `kill: uso: kill <proceso | pid | all>`;
          this.addOutput(err);
          return { output: err };
        }
        const target = args[0].toLowerCase();
        if (target === 'all' || target === 'bloatware' || target === 'vendor_lockin.daemon' || target === '101' || target === '102' || target === '103') {
          this.processes = [];
          const out = `[SIGKILL] Proceso(s) purgado(s) con éxito. Memoria residual: 0.0% (Recursos liberados).`;
          this.addOutput(out);
          return { output: out };
        }
        const filtered = this.processes.filter((p) => p.name.toLowerCase() !== target && p.pid.toString() !== target);
        if (filtered.length < this.processes.length) {
          this.processes = filtered;
          const out = `[SIGKILL] Proceso '${target}' purgado con éxito.`;
          this.addOutput(out);
          return { output: out };
        }
        const notFound = `kill: (${target}) - No existe tal proceso`;
        this.addOutput(notFound);
        return { output: notFound };
      }

      case 'ls': {
        const showHidden = args.includes('-la') || args.includes('-a') || args.includes('-al');
        const files = this.vfs.listFiles('/', showHidden);
        let out = '';
        if (showHidden) {
          out = files
            .map((f) => `${f.permissions.padEnd(11)} 1 ${f.owner.padEnd(8)} ${f.group.padEnd(8)} ${f.size.toString().padStart(5)} ${f.date} ${f.name}`)
            .join('\n');
        } else {
          out = files.map((f) => f.name).join('   ');
        }
        this.addOutput(out);
        return { output: out };
      }

      case 'cat': {
        if (args.length === 0) {
          const err = `cat: falta argumento de fichero`;
          this.addOutput(err);
          return { output: err };
        }
        const filePath = args[0];
        const res = this.vfs.readFile(filePath, this.user);
        if (res.success && res.content !== undefined) {
          this.addOutput(res.content);
          return { output: res.content };
        }
        const err = res.error || `cat: ${filePath}: No encontrado`;
        this.addOutput(err);
        return { output: err };
      }

      case 'man': {
        if (args.length === 0 || args[0] !== 'break') {
          const err = `¿Qué manual desea ver? Pruebe con 'man break'`;
          this.addOutput(err);
          return { output: err };
        }
        const manPage = `LOCKIN-BREAKER(1)              Synthex System Manual             LOCKIN-BREAKER(1)

NOMBRE
       break - Inicia el entorno de pruebas Lock-in Breaker

SINOPSIS
       break

DESCRIPCIÓN
       Ejecuta el juego arcade de colisiones físicas vectoriales en tiempo real.
       Los parámetros de inicio se encuentran en el archivo /bin/break.
       (Nota: La edición de dicho archivo requiere privilegios de superusuario).

VÉASE TAMBIÉN
       status(1), kill(1), nano(1), sudo(8)

Synthex Interactive OS          Septiembre 2026                 LOCKIN-BREAKER(1)`.trim();
        this.addOutput(manPage);
        return { output: manPage };
      }

      case 'base64': {
        if (args.length === 0) {
          const err = `base64: uso: base64 [-d] <cadena>`;
          this.addOutput(err);
          return { output: err };
        }
        try {
          if (args[0] === '-d' || args[0] === '-D') {
            const raw = args[1] || '';
            const decoded = atob(raw.trim());
            this.addOutput(decoded);
            return { output: decoded };
          } else {
            const encoded = btoa(args[0]);
            this.addOutput(encoded);
            return { output: encoded };
          }
        } catch {
          const err = `base64: entrada no válida para decodificación Base64`;
          this.addOutput(err);
          return { output: err };
        }
      }

      case 'sudo': {
        if (this.user === 'root') {
          // Ya es root
          if (args.length === 0) return { output: '' };
          return this.executeInternal(args.join(' '));
        }

        this.isAwaitingPassword = true;
        this.pendingSudoCommand = args.join(' ');
        const promptText = `[sudo] password for synthex: `;
        return {
          output: promptText,
          requestPassword: true,
        };
      }

      case 'nano': {
        if (args.length === 0) {
          const err = `nano: falta nombre de fichero`;
          this.addOutput(err);
          return { output: err };
        }
        const fileTarget = args[0];
        if (fileTarget === '/bin/break' || fileTarget === 'bin/break') {
          if (this.user !== 'root') {
            const err = `[ Error: EPERM: Permiso denegado. Solo el usuario root tiene permisos de escritura en /bin/break ]`;
            this.addOutput(err);
            return { output: err };
          }
        }
        return {
          output: `Abriendo editor Nano...`,
          action: 'OPEN_NANO',
          editFile: fileTarget,
        };
      }

      case 'break': {
        if (this.processes.length > 0) {
          const err = `break: error: memoria insuficiente. Hay procesos en segundo plano bloqueando la ejecución.\nUsa 'status' para consultar los procesos activos y 'kill all' para liberarla.`;
          this.addOutput(err);
          return { output: err };
        }

        const out = `Iniciando Lock-in Breaker...`;
        this.addOutput(out);
        return {
          output: out,
          action: 'START_GAME',
        };
      }

      case 'exit': {
        const out = `Cerrando terminal interactiva y regresando al bento...`;
        this.addOutput(out);
        return {
          output: out,
          action: 'EXIT',
        };
      }

      default: {
        const err = `${command}: comando no encontrado. Escriba 'help' para ver la lista.`;
        this.addOutput(err);
        return { output: err };
      }
    }
  }

  public autocomplete(rawInput: string): AutocompleteResult {
    const commands = ['help', 'clear', 'status', 'kill', 'ls', 'cat', 'man', 'base64', 'sudo', 'nano', 'break', 'exit'];

    if (!rawInput.includes(' ')) {
      const prefix = rawInput.toLowerCase();
      const matches = commands.filter((cmd) => cmd.startsWith(prefix));
      if (matches.length === 0) {
        return { completed: rawInput, candidates: [], hasMultiple: false };
      }
      if (matches.length === 1) {
        return { completed: matches[0] + ' ', candidates: matches, hasMultiple: false };
      }
      const lcp = findLongestCommonPrefix(matches);
      return { completed: lcp, candidates: matches, hasMultiple: true };
    }

    // Hay argumentos
    const parts = rawInput.split(' ');
    const cmd = parts[0].toLowerCase();
    const lastArg = parts[parts.length - 1];
    const prefixArgs = parts.slice(0, -1).join(' ') + ' ';

    if (cmd === 'sudo' && parts.length === 2) {
      const subPrefix = lastArg.toLowerCase();
      const matches = commands.filter((c) => c !== 'sudo' && c.startsWith(subPrefix));
      if (matches.length === 1) {
        return { completed: prefixArgs + matches[0] + ' ', candidates: matches, hasMultiple: false };
      }
      if (matches.length > 1) {
        const lcp = findLongestCommonPrefix(matches);
        return { completed: prefixArgs + lcp, candidates: matches, hasMultiple: true };
      }
      return { completed: rawInput, candidates: [], hasMultiple: false };
    }

    if (cmd === 'kill') {
      const processCandidates = [...this.processes.map((p) => p.name), 'all'];
      const matches = processCandidates.filter((p) => p.toLowerCase().startsWith(lastArg.toLowerCase()));
      if (matches.length === 1) {
        return { completed: prefixArgs + matches[0], candidates: matches, hasMultiple: false };
      }
      if (matches.length > 1) {
        const lcp = findLongestCommonPrefix(matches);
        return { completed: prefixArgs + lcp, candidates: matches, hasMultiple: true };
      }
      return { completed: rawInput, candidates: [], hasMultiple: false };
    }

    if (cmd === 'cat' || cmd === 'nano' || cmd === 'ls') {
      const allPaths = this.vfs.getAllPaths();
      const fileOptions = new Set<string>();
      for (const p of allPaths) {
        const entry = this.vfs.getEntry(p);
        const isDir = entry?.isDirectory || p === '/bin';
        const formatted = isDir ? (p.endsWith('/') ? p : p + '/') : p;
        fileOptions.add(formatted);
        if (formatted.startsWith('/')) {
          const rel = formatted.substring(1);
          fileOptions.add(rel);
        }
      }
      const fileList = Array.from(fileOptions);
      const matches = fileList.filter((f) => f.startsWith(lastArg));
      if (matches.length === 1) {
        return { completed: prefixArgs + matches[0], candidates: matches, hasMultiple: false };
      }
      if (matches.length > 1) {
        const lcp = findLongestCommonPrefix(matches);
        return { completed: prefixArgs + lcp, candidates: matches, hasMultiple: true };
      }
      return { completed: rawInput, candidates: [], hasMultiple: false };
    }

    if (cmd === 'man') {
      if ('break'.startsWith(lastArg.toLowerCase())) {
        return { completed: prefixArgs + 'break', candidates: ['break'], hasMultiple: false };
      }
    }

    return { completed: rawInput, candidates: [], hasMultiple: false };
  }
}

